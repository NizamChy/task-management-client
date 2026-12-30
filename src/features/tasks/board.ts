import { STATUSES, type Status, type Task } from "./types";

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });
const time = new Intl.DateTimeFormat("en-US", { timeStyle: "short" });

export const formatDeadline = (deadline: string) => {
  const value = new Date(deadline);
  return Number.isNaN(value.getTime()) ? "" : `${date.format(value)}, ${time.format(value)}`;
};

export const isOverdue = ({ deadline, status }: Pick<Task, "deadline" | "status">, now = new Date()) =>
  status !== "completed" && deadline !== "" && new Date(deadline) < now;

// The nearest deadline first; tasks without one go last. ISO text sorts by time.
const byDeadline = (a: Task, b: Task) => {
  if (!a.deadline || !b.deadline) return Number(!a.deadline) - Number(!b.deadline);
  return a.deadline.localeCompare(b.deadline);
};

export const groupByStatus = (tasks: Task[]) =>
  Object.fromEntries(
    STATUSES.map((status) => [status, tasks.filter((task) => task.status === status).sort(byDeadline)]),
  ) as Record<Status, Task[]>;
