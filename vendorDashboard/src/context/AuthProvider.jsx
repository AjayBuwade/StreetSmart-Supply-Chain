import { useCallback, useState } from "react";
import { AuthContext } from "./authContext";

const ROLE_KEY = "agrisource_auth_role";

function loadRole() {
  try {
    const stored = localStorage.getItem(ROLE_KEY);
    return stored === "supplier" || stored === "vendor" ? stored : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [role, setRole] = useState(loadRole);

  const loginAs = useCallback((nextRole) => {
    setRole(nextRole);
    try {
      localStorage.setItem(ROLE_KEY, nextRole);
    } catch {
      // Ignore storage failures — the session still works, just won't
      // survive a refresh in private-browsing-style environments.
    }
  }, []);

  const logout = useCallback(() => {
    setRole(null);
    try {
      localStorage.removeItem(ROLE_KEY);
    } catch {
      // see note above
    }
  }, []);

  return (
    <AuthContext.Provider value={{ role, loginAs, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
