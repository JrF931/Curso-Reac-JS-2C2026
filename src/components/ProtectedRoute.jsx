import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Loading from "./Loading.jsx";

export default function ProtectedRoute({ children, soloAdmin = false }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) return <Loading texto="Verificando sesión..." />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (soloAdmin && !isAdmin) return <Navigate to="/" replace />;
  return children;
}