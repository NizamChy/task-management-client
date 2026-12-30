import { Link } from "react-router-dom";
import todoList from "@/assets/todo-list.webp";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/useAuth";
import { STATUS_STYLE } from "@/features/tasks/status";
import { STATUSES, type Status } from "@/features/tasks/types";
import { cn } from "@/lib/utils";

const PAGES: Record<Status, { text: string; examples: string[] }> = {
  todo: {
    text: "Write a task down with a deadline and a priority.",
    examples: ["Book the dentist", "Send the invoice"],
  },
  ongoing: { text: "Drag it here when you start working on it.", examples: ["Write the report"] },
  completed: { text: "Move it here when it is done.", examples: ["Pay the internet bill"] },
};

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-16 pb-6">
      <section className="grid overflow-hidden rounded-lg border bg-card md:grid-cols-[5fr_6fr]">
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight lg:text-6xl">
            Finish what you wrote down
          </h1>
          <p className="mt-4 max-w-prose text-lg text-muted-foreground">
            Keep your tasks in one place, see which deadline comes first, and move each one along until it is
            done.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {user ? (
              <Button asChild>
                <Link to="/dashboard">Open my tasks</Link>
              </Button>
            ) : (
              <>
                <Button asChild>
                  <Link to="/signup">Create an account</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/signin">Sign in</Link>
                </Button>
              </>
            )}
          </div>
        </div>
        <img
          src={todoList}
          alt=""
          width={1400}
          height={933}
          className="h-60 w-full object-cover object-[60%_30%] md:h-full md:min-h-[26rem]"
        />
      </section>

      <section aria-labelledby="how">
        <h2 id="how" className="page-title mb-8">
          Three pages for every task
        </h2>
        <ol className="grid gap-8 md:grid-cols-3 md:gap-5">
          {STATUSES.map((status) => {
            const { label, dot } = STATUS_STYLE[status];
            return (
              <li key={status} className="sheet px-5 pb-5">
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <span className={cn("h-3 w-3 rounded-full", dot)} aria-hidden="true" />
                  {label}
                </h3>
                <p className="mt-1 text-muted-foreground">{PAGES[status].text}</p>
                <ul className="mt-4 divide-y border-t">
                  {PAGES[status].examples.map((example) => (
                    <li
                      key={example}
                      className={cn("py-2 font-medium", status === "completed" && "line-through opacity-70")}
                    >
                      {example}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
