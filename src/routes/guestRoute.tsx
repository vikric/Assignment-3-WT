import { Navigate, Outlet } from "react-router";
import { useAuthState } from "../hooks/useAuthLogin";

/**
 * Only allows access for users who are not authenticated.
 *
 * Authenticated users are redirected to the dashboard.
 *
 * @returns Guest content or redirect.
 */
export default function GuestRoute() {
  const { isAuthenticated, isLoading } = useAuthState();

  if (isLoading) {
    return <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-purple-800 "></div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
