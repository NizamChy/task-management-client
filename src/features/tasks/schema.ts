import { z } from "zod";
import { PRIORITIES } from "./types";

export const taskSchema = z.object({
  title: z.string().trim().min(1, "Type a title.").max(120, "Use 120 characters or fewer."),
  description: z.string().trim().max(2000, "Use 2000 characters or fewer."),
  deadline: z.string(),
  priority: z.enum(PRIORITIES),
});

export type TaskInput = z.infer<typeof taskSchema>;
