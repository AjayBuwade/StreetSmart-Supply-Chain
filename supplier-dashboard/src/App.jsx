import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import PriceUpdates from "./pages/PriceUpdates";
import Orders from "./pages/Orders";
import MarketTrends from "./pages/MarketTrends";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import { SupplierDataProvider } from "./context/SupplierDataContext";

function App() {
  return (
    <SupplierDataProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="price-updates" element={<PriceUpdates />} />
          <Route path="orders" element={<Orders />} />
          <Route path="market-trends" element={<MarketTrends />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </SupplierDataProvider>
  );
}

export default App;
