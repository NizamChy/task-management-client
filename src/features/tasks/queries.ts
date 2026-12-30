import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "@/lib/api";
import type { TaskInput } from "./schema";
import type { Status, Task, TaskList } from "./types";

const KEY = ["private", "tasks"];

export const useTasks = () =>
  useQuery({ queryKey: KEY, queryFn: () => api<TaskList>("/tasks", { signedIn: true }) });

const useRefresh = () => {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: KEY });
};

export const useSaveTask = (id?: string) => {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (body: TaskInput) =>
      api<Task>(id ? `/tasks/${id}` : "/tasks", { method: id ? "PUT" : "POST", body, signedIn: true }),
    onSuccess: refresh,
  });
};

// The card moves at once and goes back if the server refuses.
export const useMoveTask = () => {
  const client = useQueryClient();
  const refresh = useRefresh();
  const show = (id: string, status: Status) =>
    client.setQueryData<TaskList>(
      KEY,
      (old) => old && { ...old, tasks: old.tasks.map((t) => (t._id === id ? { ...t, status } : t)) },
    );

  return useMutation({
    mutationFn: ({ task, status }: { task: Task; status: Status }) =>
      api<Task>(`/tasks/${task._id}/status`, { method: "PATCH", body: { status }, signedIn: true }),
    onMutate: async ({ task, status }) => {
      await client.cancelQueries({ queryKey: KEY });
      show(task._id, status);
    },
    onError: (error, { task }) => {
      show(task._id, task.status);
      toast.error(`Could not move the task: ${error.message}`);
    },
    onSettled: refresh,
  });
};

export const useDeleteTask = () => {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (id: string) => api(`/tasks/${id}`, { method: "DELETE", signedIn: true }),
    onSuccess: () => {
      toast.success("Task deleted");
      return refresh();
    },
    onError: (error) => toast.error(`Could not delete the task: ${error.message}`),
  });
};
