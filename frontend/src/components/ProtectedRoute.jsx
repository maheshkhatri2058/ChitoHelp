import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowed }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/" />;

  if (allowed && !allowed.includes(role)) {
    return <Navigate to="/" />;
  }

  return children;
}
