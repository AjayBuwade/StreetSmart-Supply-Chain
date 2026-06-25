import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/shared/Layout";
import RequireRole from "./components/RequireRole";
import { AppDataProvider } from "./context/AppDataContext";
import { AuthProvider } from "./context/AuthProvider";
import { useAuth } from "./hooks/useAuth";
import { supplierNavItems, vendorNavItems } from "./config/navigation";

import Login from "./pages/auth/Login";

import SupplierDashboard from "./pages/supplier/Dashboard";
import SupplierProducts from "./pages/supplier/Products";
import SupplierPriceUpdates from "./pages/supplier/PriceUpdates";
import SupplierOrders from "./pages/supplier/Orders";
import SupplierMarketTrends from "./pages/supplier/MarketTrends";
import SupplierAnalytics from "./pages/supplier/Analytics";
import SupplierSettings from "./pages/supplier/Settings";

import VendorDashboard from "./pages/vendor/Dashboard";
import VendorSearch from "./pages/vendor/Search";
import VendorSuppliers from "./pages/vendor/Suppliers";
import VendorSupplierDetail from "./pages/vendor/SupplierDetail";
import VendorPlaceOrder from "./pages/vendor/PlaceOrder";
import VendorMyOrders from "./pages/vendor/MyOrders";
import VendorSavedSuppliers from "./pages/vendor/SavedSuppliers";
import VendorAnalytics from "./pages/vendor/Analytics";
import VendorSettings from "./pages/vendor/Settings";

const SUPPLIER_SWITCH = {
  role: "vendor",
  to: "/vendor/dashboard",
  label: "Switch to Vendor",
};

const VENDOR_SWITCH = {
  role: "supplier",
  to: "/supplier/dashboard",
  label: "Switch to Supplier",
};

function RootRedirect() {
  const { role } = useAuth();
  return <Navigate to={role ? `/${role}/dashboard` : "/login"} replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<RootRedirect />} />

      <Route
        path="/supplier"
        element={
          <RequireRole role="supplier">
            <Layout
              role="supplier"
              navItems={supplierNavItems}
              portalLabel="Supplier Portal"
              switchTo={SUPPLIER_SWITCH}
            />
          </RequireRole>
        }
      >
        <Route path="dashboard" element={<SupplierDashboard />} />
        <Route path="products" element={<SupplierProducts />} />
        <Route path="price-updates" element={<SupplierPriceUpdates />} />
        <Route path="orders" element={<SupplierOrders />} />
        <Route path="market-trends" element={<SupplierMarketTrends />} />
        <Route path="analytics" element={<SupplierAnalytics />} />
        <Route path="settings" element={<SupplierSettings />} />
      </Route>

      <Route
        path="/vendor"
        element={
          <RequireRole role="vendor">
            <Layout
              role="vendor"
              navItems={vendorNavItems}
              portalLabel="Vendor Portal"
              switchTo={VENDOR_SWITCH}
            />
          </RequireRole>
        }
      >
        <Route path="dashboard" element={<VendorDashboard />} />
        <Route path="search" element={<VendorSearch />} />
        <Route path="suppliers" element={<VendorSuppliers />} />
        <Route path="suppliers/:supplierId" element={<VendorSupplierDetail />} />
        <Route path="place-order" element={<VendorPlaceOrder />} />
        <Route path="orders" element={<VendorMyOrders />} />
        <Route path="saved" element={<VendorSavedSuppliers />} />
        <Route path="analytics" element={<VendorAnalytics />} />
        <Route path="settings" element={<VendorSettings />} />
      </Route>

      <Route path="*" element={<RootRedirect />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <AppRoutes />
      </AppDataProvider>
    </AuthProvider>
  );
}

export default App;
