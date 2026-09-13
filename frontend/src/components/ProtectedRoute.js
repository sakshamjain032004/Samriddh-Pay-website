import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

export function ProtectedRoute({ role, children }) {
  const { user, demoRole } = useAuth();

  // Demo mode grants access to the matching dashboard without a real account.
  if (demoRole === role) return children;

  if (user === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!user) return <Navigate to={role === "merchant" ? "/merchant/login" : "/farmer/login"} replace />;
  if (user.role !== role) return <Navigate to={user.role === "merchant" ? "/merchant/dashboard" : "/farmer/dashboard"} replace />;

  return children;
}
