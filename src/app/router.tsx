import type { ComponentType } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { Spinner } from "@/components/ui/states";
import { PrivateRoute } from "@/features/auth/PrivateRoute";
import HomePage from "@/features/home/HomePage";
import { ErrorPage } from "./ErrorPage";
import { MainLayout } from "./MainLayout";

type Importer = () => Promise<{ default: ComponentType }>;

// Each page is downloaded when it is first visited.
const page = (path: string, load: Importer) => ({
  path,
  lazy: async () => ({ Component: (await load()).default }),
});

const privatePage = (path: string, load: Importer) => ({
  path,
  lazy: async () => {
    const { default: Page } = await load();
    return {
      element: (
        <PrivateRoute>
          <Page />
        </PrivateRoute>
      ),
    };
  },
});

// Addresses from the first version of the site.
const moved = (path: string, to: string) => ({ path, element: <Navigate to={to} replace /> });

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <Spinner />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { path: "/", element: <HomePage /> },
          page("/signin", () => import("@/features/auth/SignInPage")),
          page("/signup", () => import("@/features/auth/SignUpPage")),
          privatePage("/dashboard", () => import("@/features/tasks/DashboardPage")),
          privatePage("/newtask", () => import("@/features/tasks/NewTaskPage")),
          privatePage("/updatetask/:id", () => import("@/features/tasks/EditTaskPage")),
          moved("/previoustask", "/dashboard"),
          moved("/login", "/signin"),
          moved("/register", "/signup"),
        ],
      },
    ],
  },
]);
