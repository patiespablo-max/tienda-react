import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../componentes/Context/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p>Cargando...</p>;

  if (!user) {
    // Guardamos a dónde quería ir para devolverlo después del login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />; 
}