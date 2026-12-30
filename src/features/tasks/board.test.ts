import { expect, test } from "vitest";
import { formatDeadline, groupByStatus, isOverdue } from "./board";
import { taskSchema } from "./schema";
import type { Task } from "./types";

const task = (extra: Partial<Task>): Task => ({
  _id: "1",
  title: "Task",
  description: "",
  deadline: "",
  priority: "low",
  status: "todo",
  ...extra,
});

test("tasks are split by status, nearest deadline first and none last", () => {
  const board = groupByStatus([
    task({ _id: "none" }),
    task({ _id: "late", deadline: "2026-03-01T09:00" }),
    task({ _id: "done", status: "completed" }),
    task({ _id: "soon", deadline: "2026-01-31T18:30" }),
  ]);
  expect(board.todo.map((t) => t._id)).toEqual(["soon", "late", "none"]);
  expect(board.ongoing).toEqual([]);
  expect(board.completed.map((t) => t._id)).toEqual(["done"]);
});

test("a completed task or one without a deadline is never overdue", () => {
  const now = new Date("2026-02-01T00:00");
  const deadline = "2026-01-31T18:30";
  expect(isOverdue(task({ deadline }), now)).toBe(true);
  expect(isOverdue(task({ deadline, status: "completed" }), now)).toBe(false);
  expect(isOverdue(task({}), now)).toBe(false);
  expect(isOverdue(task({ deadline: "2026-02-01T10:00" }), now)).toBe(false);
});

test("a deadline keeps the time that was typed", () => {
  expect(formatDeadline("2026-01-31T18:30").replace(/\s/g, " ")).toBe("31 Jan 2026, 6:30 PM");
  expect(formatDeadline("")).toBe("");
});

test("a title of only spaces is refused", () => {
  const form = { title: "  ", description: "", deadline: "", priority: "low" };
  expect(taskSchema.safeParse(form).success).toBe(false);
  expect(taskSchema.safeParse({ ...form, title: "Call home" }).success).toBe(true);
});
