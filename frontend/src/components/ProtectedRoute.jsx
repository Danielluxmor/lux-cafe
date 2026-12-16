
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({
  allowedRoles,
  loginPath,
}) {
  const { user, isAuthenticated } = useAuth();

  // If user is not logged in
  if (!isAuthenticated || !user) {
    return <Navigate to={loginPath} replace />;
  }

  const userRole = user.role?.toUpperCase();

  // If user does not have permission
  if (!allowedRoles.includes(userRole)) {
    const roleHome = {
      ADMIN: "/admin/dashboard",
      WAITER: "/waiter/dashboard",
      KITCHEN: "/kitchen/orders",
    };

    return (
      <Navigate
        to={roleHome[userRole] || "/"}
        replace
      />
    );
  }

  return <Outlet />;
}
