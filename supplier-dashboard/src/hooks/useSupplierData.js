import { useContext } from "react";
import { SupplierDataContext } from "../context/context";

export function useSupplierData() {
  const ctx = useContext(SupplierDataContext);
  if (!ctx) {
    throw new Error("useSupplierData must be used within a SupplierDataProvider");
  }
  return ctx;
}
