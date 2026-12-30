import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { useTasks } from "./queries";
import { TaskForm } from "./TaskForm";

export default function EditTaskPage() {
  const { id } = useParams();
  const { data, isPending, refetch } = useTasks();

  if (isPending) return <Spinner label="Loading task" />;
  if (!data) return <LoadError title="Could not load this task" onRetry={refetch} />;

  const task = data.tasks.find(({ _id }) => _id === id);
  if (task) return <TaskForm key={task._id} task={task} />;
  return (
    <EmptyState title="This task does not exist">
      <p>It may have been deleted.</p>
      <Button asChild size="sm" className="mt-4">
        <Link to="/dashboard">Back to my tasks</Link>
      </Button>
    </EmptyState>
  );
}
