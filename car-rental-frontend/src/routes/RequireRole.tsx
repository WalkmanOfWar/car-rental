import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import type { ReactNode } from "react";

type RequireRoleProps = {
  children: ReactNode;
  role: string; // np. "ROLE_ADMIN"
};

export function RequireRole({ children, role }: RequireRoleProps) {
  const { loading, isAuthenticated, roles } = useAuth();
  const location = useLocation();

  if (loading) {
    return null;
  }

  if (!isAuthenticated) {
    // nie zalogowany → na login
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!roles.includes(role)) {
    // zalogowany, ale bez roli → 403
    return <Navigate to="/forbidden" replace />;
  }

  return <>{children}</>;
}
