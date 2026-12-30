import { Moon, Sun } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/features/auth/useAuth";
import { cn } from "@/lib/utils";
import { AccountPhoto } from "./AccountPhoto";

interface NavbarProps {
  dark: boolean;
  onToggleTheme: () => void;
}

export const Navbar = ({ dark, onToggleTheme }: NavbarProps) => {
  const { user, loading, logOut } = useAuth();
  const ThemeIcon = dark ? Sun : Moon;

  return (
    <header className="sticky top-0 z-20 border-b bg-card">
      <nav aria-label="Main" className="mx-auto flex max-w-screen-xl items-center gap-1 px-4 py-2 sm:gap-2">
        <Link to="/" className="flex min-w-0 items-center gap-2 py-1 font-bold">
          <img className="h-8 w-8" src="/favicon.svg" alt="" />
          <span className={cn("truncate", !loading && !user ? "" : "hidden sm:inline")}>Task Management</span>
        </Link>
        {user && (
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              cn("ml-2 rounded-lg px-3 py-2 font-medium hover:bg-muted", isActive && "bg-muted")
            }
          >
            My tasks
          </NavLink>
        )}

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            aria-label={dark ? "Use light colours" : "Use dark colours"}
          >
            <ThemeIcon className="h-5 w-5" aria-hidden="true" />
          </Button>
          {!user && !loading && (
            <>
              <Button asChild size="sm">
                <Link to="/signin">Sign in</Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
                <Link to="/signup">Sign up</Link>
              </Button>
            </>
          )}
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Account menu">
                  <AccountPhoto url={user.photoURL} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <div className="px-3 py-1">
                  <p className="truncate font-semibold">{user.displayName}</p>
                  <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive" onSelect={() => logOut().catch(console.error)}>
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </nav>
    </header>
  );
};
