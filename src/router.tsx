import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import HomeLayout from "@/layout/home.layout";
import { AuthProvider } from "./providers/auth";
import ProtectedLayout from "./protected-routes";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("@/views/home"))
const Sites = lazy(() => import("@/views/sites"))
const SiteItem = lazy(() => import("@/views/sites.item"))
const Planning = lazy(() => import("@/views/planning"))
const Login = lazy(() => import("@/views/login"))
export const router = createBrowserRouter([
    {
        element: <AuthProvider>
            <Outlet />
        </AuthProvider>,
        children: [
            {
                element: <Suspense fallback={<>Loading pages...</>}>
                    <HomeLayout />
                </Suspense>
                ,
                children: [
                    {
                        path: "/",
                        element: <Navigate to="/login" replace />
                    },
                    {
                        path: "/home",
                        element: <Home />
                    },
                    {
                        element: <ProtectedLayout />,
                        children: [
                            {
                                path: "/sites",
                                element: <Sites />
                            },
                            {
                                path: "/sites/:id",
                                element: <SiteItem />
                            },
                            {
                                path: "/planning",
                                element: <Planning />
                            }
                        ]
                    }
                ],
            },
            {
                path: "/login",
                element: <Login />
            }
        ]
    }
], {
    basename: "/v2/"
})