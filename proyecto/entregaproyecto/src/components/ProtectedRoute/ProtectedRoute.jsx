import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Esperamos a que Firebase diga si hay alguien logueado
  if (loading) return <p>Cargando...</p>;

  // Si no hay usuario, lo mandamos al login
  if (!user) return <Navigate to="/admin/login" />;

  // Si hay usuario, mostramos lo que envuelve
  return children;
};
