import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Redirige a login y recuerda de dónde venía
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
}
