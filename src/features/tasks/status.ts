import type { Priority, Status } from "./types";

export const STATUS_STYLE: Record<Status, { label: string; dot: string; empty: string }> = {
  todo: { label: "To-do", dot: "bg-todo", empty: "Nothing waiting. Add a task to get started." },
  ongoing: { label: "Ongoing", dot: "bg-ongoing", empty: "Drag a task here when you start it." },
  completed: { label: "Completed", dot: "bg-completed", empty: "Finished tasks go here." },
};

export const PRIORITY_LABEL: Record<Priority, string> = { low: "Low", moderate: "Moderate", high: "High" };
