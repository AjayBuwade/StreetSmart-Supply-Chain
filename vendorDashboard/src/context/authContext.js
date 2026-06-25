import { createContext } from "react";

// Holds which portal ("supplier" | "vendor") the current browser session is
// signed in as. Not real authentication — there's no backend — but it's a
// single source of truth so every route guard and nav element agrees on it.
export const AuthContext = createContext(null);
