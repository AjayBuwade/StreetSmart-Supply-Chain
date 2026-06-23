import { useCallback, useMemo, useState } from "react";
import { SupplierDataContext } from "./context";
import {
  products as initialProducts,
  orders as initialOrders,
  priceAlerts,
  revenueTrend,
  categoryShare,
  topProducts,
  marketTrends,
  supplier as defaultProfile,
} from "../data/mockData";
import { stockStatus, isToday } from "../utils/format";
import { useToast } from "../hooks/useToast";

const ORDER_FLOW = ["Pending", "Accepted", "Packed", "Out for Delivery", "Delivered"];
const PROFILE_STORAGE_KEY = "agrisource_supplier_profile";

let productIdCounter = initialProducts.length + 1;

function loadStoredProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return defaultProfile;
    // Merge over defaults so any fields added later (new app version)
    // still have a sensible fallback value.
    return { ...defaultProfile, ...JSON.parse(raw) };
  } catch {
    return defaultProfile;
  }
}

export function SupplierDataProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [profile, setProfile] = useState(loadStoredProfile);
  const { toast, showToast } = useToast();

  const updatePrice = useCallback(
    (id, newPrice) => {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id
            ? { ...p, price: newPrice, lastUpdated: new Date().toISOString() }
            : p
        )
      );
      showToast("Price updated successfully");
    },
    [showToast]
  );

  const addProduct = useCallback(
    (product) => {
      const id = `P-${1000 + productIdCounter++}`;
      setProducts((prev) => [
        { ...product, id, lastUpdated: new Date().toISOString() },
        ...prev,
      ]);
      showToast("Product added successfully");
    },
    [showToast]
  );

  const editProduct = useCallback(
    (id, updates) => {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, ...updates, lastUpdated: new Date().toISOString() } : p
        )
      );
      showToast("Product updated successfully");
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (id) => {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      showToast("Product deleted");
    },
    [showToast]
  );

  const acceptOrder = useCallback(
    (id) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: "Accepted" } : o))
      );
      showToast("Order accepted");
    },
    [showToast]
  );

  const rejectOrder = useCallback(
    (id) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: "Rejected" } : o))
      );
      showToast("Order rejected");
    },
    [showToast]
  );

  const advanceOrder = useCallback(
    (id) => {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== id) return o;
          const idx = ORDER_FLOW.indexOf(o.status);
          const next = ORDER_FLOW[Math.min(idx + 1, ORDER_FLOW.length - 1)];
          return { ...o, status: next };
        })
      );
      showToast("Order status updated");
    },
    [showToast]
  );

  const updateProfile = useCallback(
    (updates) => {
      setProfile((prev) => {
        const next = { ...prev, ...updates };
        try {
          localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Storage can fail in private browsing / disabled storage —
          // the UI still updates for this session even if it can't persist.
        }
        return next;
      });
      showToast("Profile updated successfully");
    },
    [showToast]
  );

  const stats = useMemo(() => {
    const lowStockCount = products.filter(
      (p) => stockStatus(p.stock, p.lowStockAt) !== "In Stock"
    ).length;

    const activeOrders = orders.filter((o) =>
      ["Accepted", "Packed", "Out for Delivery"].includes(o.status)
    ).length;

    const pendingOrders = orders.filter((o) => o.status === "Pending").length;

    const todaysRevenue = orders
      .filter((o) => isToday(o.placedAt) && o.status !== "Rejected")
      .reduce((sum, o) => sum + o.amount, 0);

    return {
      totalProducts: products.length,
      lowStockCount,
      activeOrders,
      pendingOrders,
      todaysRevenue,
    };
  }, [products, orders]);

  const value = {
    products,
    orders,
    stats,
    priceAlerts,
    revenueTrend,
    categoryShare,
    topProducts,
    marketTrends,
    profile,
    toast,
    updatePrice,
    addProduct,
    editProduct,
    deleteProduct,
    acceptOrder,
    rejectOrder,
    advanceOrder,
    updateProfile,
    showToast,
  };

  return (
    <SupplierDataContext.Provider value={value}>
      {children}
    </SupplierDataContext.Provider>
  );
}
