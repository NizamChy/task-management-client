export const STATUSES = ["todo", "ongoing", "completed"] as const;
export type Status = (typeof STATUSES)[number];

export const PRIORITIES = ["low", "moderate", "high"] as const;
export type Priority = (typeof PRIORITIES)[number];

export interface Task {
  _id: string;
  title: string;
  description: string;
  // Local time without a zone, like 2026-01-31T18:30; empty when there is none.
  deadline: string;
  priority: Priority;
  status: Status;
}

export interface TaskList {
  tasks: Task[];
  // Older tasks exist for this email, but the email is not verified yet.
  hasUnclaimed: boolean;
}
