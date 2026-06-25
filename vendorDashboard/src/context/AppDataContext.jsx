import { useCallback, useMemo, useState } from "react";
import { AppDataContext } from "./context";
import {
  products as initialProducts,
  orders as initialOrders,
  suppliers,
  supplierUser,
  vendorUser,
  priceAlerts,
  revenueTrend,
  categoryShare,
  topProducts,
  marketTrends,
  ORDER_FLOW,
  CURRENT_SUPPLIER_ID,
  CURRENT_VENDOR_ID,
} from "../data/mockData";
import { stockStatus, isToday, isThisMonth } from "../utils/format";
import { useToast } from "../hooks/useToast";

const SUPPLIER_PROFILE_KEY = "agrisource_supplier_profile";
const VENDOR_PROFILE_KEY = "agrisource_vendor_profile";
const SAVED_SUPPLIERS_KEY = "agrisource_saved_suppliers";

let productIdCounter = initialProducts.length + 1;
let orderIdCounter = 60100; // continues on from the ORD-600xx seed orders

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(fallback)) return Array.isArray(parsed) ? parsed : fallback;
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can fail in private browsing / disabled storage — the UI
    // still updates for this session even if it can't persist.
  }
}

export function AppDataProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [supplierProfile, setSupplierProfile] = useState(() =>
    loadJSON(SUPPLIER_PROFILE_KEY, supplierUser)
  );
  const [vendorProfile, setVendorProfile] = useState(() =>
    loadJSON(VENDOR_PROFILE_KEY, vendorUser)
  );
  const [savedSupplierIds, setSavedSupplierIds] = useState(() =>
    loadJSON(SAVED_SUPPLIERS_KEY, ["SUP-002"])
  );
  const { toast, showToast } = useToast();

  // ---- Product mutations (Supplier side) ---------------------------------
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
        {
          ...product,
          id,
          supplierId: CURRENT_SUPPLIER_ID,
          supplierName: supplierProfile.companyName,
          lastUpdated: new Date().toISOString(),
        },
        ...prev,
      ]);
      showToast("Product added successfully");
    },
    [showToast, supplierProfile.companyName]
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

  // ---- Order mutations -----------------------------------------------------
  const placeOrder = useCallback(
    ({ productId, quantity, deliveryType, deliveryPreference, notes }) => {
      const product = products.find((p) => p.id === productId);
      if (!product) return null;

      const supplier = suppliers.find((s) => s.id === product.supplierId);
      const id = `ORD-${orderIdCounter++}`;
      const newOrder = {
        id,
        vendorId: CURRENT_VENDOR_ID,
        vendorName: vendorProfile.companyName,
        vendorLocation: vendorProfile.address,
        supplierId: product.supplierId,
        supplierName: product.supplierName,
        supplierLocation: supplier?.location ?? "",
        productId: product.id,
        product: product.name,
        quantity: Number(quantity),
        unit: product.unit,
        deliveryType,
        deliveryPreference,
        amount: Math.round(product.price * Number(quantity)),
        status: "Placed",
        placedAt: new Date().toISOString(),
        notes: notes || "",
      };

      setOrders((prev) => [newOrder, ...prev]);
      showToast("Order placed successfully");
      return newOrder;
    },
    [products, vendorProfile, showToast]
  );

  const acceptOrder = useCallback(
    (id) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: "Confirmed" } : o))
      );
      showToast("Order confirmed");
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

  // ---- Profile mutations ----------------------------------------------------
  const updateSupplierProfile = useCallback(
    (updates) => {
      setSupplierProfile((prev) => {
        const next = { ...prev, ...updates };
        saveJSON(SUPPLIER_PROFILE_KEY, next);
        return next;
      });
      showToast("Profile updated successfully");
    },
    [showToast]
  );

  const updateVendorProfile = useCallback(
    (updates) => {
      setVendorProfile((prev) => {
        const next = { ...prev, ...updates };
        saveJSON(VENDOR_PROFILE_KEY, next);
        return next;
      });
      showToast("Profile updated successfully");
    },
    [showToast]
  );

  // ---- Saved suppliers (Vendor side) ----------------------------------------
  const toggleSavedSupplier = useCallback(
    (supplierId) => {
      setSavedSupplierIds((prev) => {
        const isSaved = prev.includes(supplierId);
        const next = isSaved ? prev.filter((id) => id !== supplierId) : [...prev, supplierId];
        saveJSON(SAVED_SUPPLIERS_KEY, next);
        showToast(isSaved ? "Removed from saved suppliers" : "Supplier saved");
        return next;
      });
    },
    [showToast]
  );

  // ---- Derived, role-scoped views --------------------------------------------
  const supplierProducts = useMemo(
    () => products.filter((p) => p.supplierId === CURRENT_SUPPLIER_ID),
    [products]
  );

  const supplierOrders = useMemo(
    () => orders.filter((o) => o.supplierId === CURRENT_SUPPLIER_ID),
    [orders]
  );

  const vendorOrders = useMemo(
    () => orders.filter((o) => o.vendorId === CURRENT_VENDOR_ID),
    [orders]
  );

  const supplierStats = useMemo(() => {
    const lowStockCount = supplierProducts.filter(
      (p) => stockStatus(p.stock, p.lowStockAt) !== "In Stock"
    ).length;

    const activeOrders = supplierOrders.filter((o) =>
      ["Confirmed", "Packed", "Out for Delivery"].includes(o.status)
    ).length;

    const pendingOrders = supplierOrders.filter((o) => o.status === "Placed").length;

    const todaysRevenue = supplierOrders
      .filter((o) => isToday(o.placedAt) && o.status !== "Rejected")
      .reduce((sum, o) => sum + o.amount, 0);

    return {
      totalProducts: supplierProducts.length,
      lowStockCount,
      activeOrders,
      pendingOrders,
      todaysRevenue,
    };
  }, [supplierProducts, supplierOrders]);

  const vendorStats = useMemo(() => {
    const pendingDeliveries = vendorOrders.filter(
      (o) => !["Delivered", "Rejected"].includes(o.status)
    ).length;

    const monthlySpending = vendorOrders
      .filter((o) => isThisMonth(o.placedAt) && o.status !== "Rejected")
      .reduce((sum, o) => sum + o.amount, 0);

    return {
      totalOrders: vendorOrders.length,
      pendingDeliveries,
      monthlySpending,
      savedSuppliersCount: savedSupplierIds.length,
    };
  }, [vendorOrders, savedSupplierIds]);

  const getSupplierById = useCallback(
    (id) => suppliers.find((s) => s.id === id) ?? null,
    []
  );

  const value = {
    // raw shared data
    products,
    orders,
    suppliers,
    // identities
    supplierProfile,
    vendorProfile,
    savedSupplierIds,
    // role-scoped derived views
    supplierProducts,
    supplierOrders,
    vendorOrders,
    supplierStats,
    vendorStats,
    // supplier analytics (static demo data)
    priceAlerts,
    revenueTrend,
    categoryShare,
    topProducts,
    marketTrends,
    // toast
    toast,
    showToast,
    // mutations
    updatePrice,
    addProduct,
    editProduct,
    deleteProduct,
    placeOrder,
    acceptOrder,
    rejectOrder,
    advanceOrder,
    updateSupplierProfile,
    updateVendorProfile,
    toggleSavedSupplier,
    getSupplierById,
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}
