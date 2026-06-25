import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

/**
 * Gates a branch of routes behind a signed-in role.
 *  - No role at all  → send to /login.
 *  - Signed in as the OTHER role → send to that role's own dashboard
 *    instead of logging them out, since this is a same-browser demo where
 *    switching portals is expected, not an error.
 */
function RequireRole({ role, children }) {
  const { role: currentRole } = useAuth();

  if (!currentRole) {
    return <Navigate to="/login" replace />;
  }

  if (currentRole !== role) {
    return <Navigate to={`/${currentRole}/dashboard`} replace />;
  }

  return children;
}

export default RequireRole;
