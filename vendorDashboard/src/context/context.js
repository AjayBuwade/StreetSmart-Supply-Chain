import { createContext } from "react";

// Single shared context for the whole platform — both the Supplier portal
// and the Vendor portal read from and mutate the exact same Provider
// instance, so there is one products array and one orders array in memory,
// never two parallel copies.
export const AppDataContext = createContext(null);
