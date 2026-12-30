import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { groupByStatus } from "./board";
import { useMoveTask } from "./queries";
import { STATUS_STYLE } from "./status";
import { TaskCard } from "./TaskCard";
import { STATUSES, type Status, type Task } from "./types";

const DraggableTask = ({ task }: { task: Task }) => {
  const { setNodeRef, listeners, isDragging } = useDraggable({ id: task._id });
  return (
    <li ref={setNodeRef} {...listeners} className={cn("cursor-grab", isDragging && "opacity-40")}>
      <TaskCard task={task} />
    </li>
  );
};

const Column = ({ status, tasks }: { status: Status; tasks: Task[] }) => {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  const { label, dot, empty } = STATUS_STYLE[status];
  return (
    <section
      ref={setNodeRef}
      aria-labelledby={`column-${status}`}
      className={cn("sheet min-w-0 px-3 pb-3 lg:min-h-[24rem]", isOver && "ring-2 ring-ring")}
    >
      <h2 id={`column-${status}`} className="flex items-center gap-2 px-1 pb-3 text-lg font-bold">
        <span className={cn("h-3 w-3 rounded-full", dot)} aria-hidden="true" />
        {label}
        <span className="ml-auto text-base font-medium text-muted-foreground">{tasks.length}</span>
      </h2>
      {tasks.length ? (
        <ul className="flex flex-col gap-3">
          {tasks.map((task) => (
            <DraggableTask key={task._id} task={task} />
          ))}
        </ul>
      ) : (
        <p className="px-1 pb-4 text-muted-foreground">{empty}</p>
      )}
    </section>
  );
};

export const TaskBoard = ({ tasks }: { tasks: Task[] }) => {
  const move = useMoveTask();
  const [draggedId, setDraggedId] = useState<string | null>(null);
  // Clicks and scrolling still work: a drag needs a real movement, or a short hold on a phone.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 8 } }),
  );
  const columns = groupByStatus(tasks);
  const dragged = tasks.find((task) => task._id === draggedId);

  const drop = ({ active, over }: DragEndEvent) => {
    setDraggedId(null);
    const task = tasks.find(({ _id }) => _id === active.id);
    if (task && over && over.id !== task.status) move.mutate({ task, status: over.id as Status });
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={({ active }) => setDraggedId(String(active.id))}
      onDragEnd={drop}
      onDragCancel={() => setDraggedId(null)}
    >
      <div className="grid items-start gap-7 lg:grid-cols-3 lg:gap-5">
        {STATUSES.map((status) => (
          <Column key={status} status={status} tasks={columns[status]} />
        ))}
      </div>
      <DragOverlay dropAnimation={null}>{dragged && <TaskCard task={dragged} lifted />}</DragOverlay>
    </DndContext>
  );
};
