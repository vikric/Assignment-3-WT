import { Navigate, Outlet } from "react-router-dom";
import { useAuthState } from "../hooks/useAuthLogin";

/**
 * Only allows access for authenticated users.
 *
 * Unauthenticated users are redirected to the login page.
 *
 * @returns Protected content or redirect.
 */
export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuthState();

  if (isLoading) {
    return <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-purple-800 "></div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
