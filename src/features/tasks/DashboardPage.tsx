import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LoadError, Spinner } from "@/components/ui/states";
import { TaskBoard } from "./TaskBoard";
import { useTasks } from "./queries";
import { VerifyEmailNotice } from "./VerifyEmailNotice";

export default function DashboardPage() {
  const { data, isPending, refetch } = useTasks();

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <h1 className="page-title">My tasks</h1>
        <Button asChild>
          <Link to="/newtask">
            <Plus className="h-4 w-4" aria-hidden="true" />
            New task
          </Link>
        </Button>
      </div>
      {data?.hasUnclaimed && <VerifyEmailNotice />}
      {data ? (
        <TaskBoard tasks={data.tasks} />
      ) : isPending ? (
        <Spinner label="Loading tasks" />
      ) : (
        <LoadError title="Could not load your tasks" onRetry={refetch} />
      )}
    </>
  );
}
