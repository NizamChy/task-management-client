import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { cn } from "@/lib/utils";
import { formatDeadline, isOverdue } from "./board";
import { useDeleteTask, useMoveTask } from "./queries";
import { PRIORITY_LABEL, STATUS_STYLE } from "./status";
import { STATUSES, type Status, type Task } from "./types";

export const TaskCard = ({ task, lifted = false }: { task: Task; lifted?: boolean }) => {
  const move = useMoveTask();
  const remove = useDeleteTask();
  const deadline = formatDeadline(task.deadline);
  const overdue = isOverdue(task);

  return (
    <article className={cn("rounded-md border bg-background p-4", lifted && "rotate-1 shadow-xl")}>
      <h3
        className={cn("break-words font-semibold", task.status === "completed" && "line-through opacity-70")}
      >
        {task.title}
      </h3>
      {task.description && (
        <p className="mt-1 line-clamp-3 whitespace-pre-line break-words text-sm text-muted-foreground">
          {task.description}
        </p>
      )}
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-sm">
        {deadline && (
          <>
            <dt className="text-muted-foreground">Deadline</dt>
            <dd className={cn(overdue && "font-semibold text-destructive")}>
              {deadline}
              {overdue && " (overdue)"}
            </dd>
          </>
        )}
        <dt className="text-muted-foreground">Priority</dt>
        <dd className={cn(task.priority === "high" && "font-semibold")}>{PRIORITY_LABEL[task.priority]}</dd>
      </dl>
      <div className="mt-3 flex items-center gap-1">
        {/* The same move as dragging, for keyboards and small screens. */}
        <select
          aria-label={`Status of ${task.title}`}
          value={task.status}
          onChange={(event) => move.mutate({ task, status: event.target.value as Status })}
          className="mr-auto h-10 min-w-0 rounded-lg border border-input bg-card px-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {STATUS_STYLE[status].label}
            </option>
          ))}
        </select>
        <Button asChild variant="ghost" size="icon">
          <Link to={`/updatetask/${task._id}`} aria-label={`Edit ${task.title}`} draggable={false}>
            <Pencil className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <ConfirmDialog
          trigger={
            <Button
              variant="ghost"
              size="icon"
              className="text-destructive"
              aria-label={`Delete ${task.title}`}
              disabled={remove.isPending}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </Button>
          }
          title={`Delete "${task.title}"?`}
          confirmLabel="Delete task"
          onConfirm={() => remove.mutate(task._id)}
        />
      </div>
    </article>
  );
};
