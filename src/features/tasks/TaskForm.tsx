import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { useSaveTask } from "./queries";
import { taskSchema, type TaskInput } from "./schema";
import { PRIORITY_LABEL } from "./status";
import { PRIORITIES, type Task } from "./types";

const EMPTY: TaskInput = { title: "", description: "", deadline: "", priority: "moderate" };

export const TaskForm = ({ task }: { task?: Task }) => {
  const navigate = useNavigate();
  const save = useSaveTask(task?._id);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TaskInput>({ resolver: zodResolver(taskSchema), defaultValues: task ?? EMPTY });

  const submit = handleSubmit(async (values) => {
    try {
      await save.mutateAsync(values);
      toast.success(task ? "Changes saved" : "Task added");
      navigate("/dashboard");
    } catch (error) {
      toast.error(`Could not save the task: ${(error as Error).message}`);
    }
  });

  return (
    <div className="sheet mx-auto mt-3 max-w-xl px-5 pb-6 sm:px-8">
      <h1 className="page-title mb-5">{task ? "Edit task" : "New task"}</h1>
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <Field label="Title" error={errors.title?.message}>
          {(field) => <Input {...field} {...register("title")} maxLength={120} />}
        </Field>
        <Field label="Description (optional)" error={errors.description?.message}>
          {(field) => <Textarea {...field} {...register("description")} rows={4} maxLength={2000} />}
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Deadline (optional)" error={errors.deadline?.message}>
            {(field) => (
              <Input {...field} {...register("deadline")} type="datetime-local" className="min-w-0" />
            )}
          </Field>
          <Field label="Priority" error={errors.priority?.message}>
            {(field) => (
              <Select {...field} {...register("priority")}>
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {PRIORITY_LABEL[priority]}
                  </option>
                ))}
              </Select>
            )}
          </Field>
        </div>
        <div className="mt-2 flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : task ? "Save changes" : "Add task"}
          </Button>
          <Button asChild variant="ghost">
            <Link to="/dashboard">Cancel</Link>
          </Button>
        </div>
      </form>
    </div>
  );
};
