import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { LOGIN_PATHS } from "../services/authService";

// Only lets a user through when they are logged in AND have the portal's role.
// NOTE: this is UX only — the backend must enforce roles on every API call.
export default function RoleProtectedRoute({ role, children }) {
  const { token, user } = useSelector((state) => state.auth);

  if (!token || !user || user.role !== role) {
    return <Navigate to={LOGIN_PATHS[role]} replace />;
  }
  return children;
}
