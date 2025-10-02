import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export function ProtectedRoute({ allowedRoles }) {
  const token = localStorage.getItem("access_token");
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  if (!token || !user) {
    return <Navigate to="/dang-nhap" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    switch (user.role) {
      case "doctor":
        return <Navigate to="/bac-si" replace />;
      case "patient":
        return <Navigate to="/" replace />;
      case "admin":
      case "superadmin":
        return <Navigate to="/admin" replace />;
      default:
        return <Navigate to="/dang-nhap" replace />;
    }
  }

  return <Outlet />;
}
