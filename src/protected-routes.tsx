import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./providers/auth";

export default function ProtectedLayout() {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading...
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to={`/login`}
                replace
                state={{ from: location }}
            />
        );
    }

    return <Outlet />;
}