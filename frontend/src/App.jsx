import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AuthPage from "./pages/AuthPage";
import DashboardLayout from "./layouts/DashboardLayout";
import SearchResults from "./pages/SearchResults";
import SupplierDashboard from "./pages/SupplierDashboard";
import OrderHistory from "./pages/OrderHistory";
import SavedListings from "./pages/SavedListings";
import ProfileSettings from "./pages/ProfileSettings";


function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen bg-cream" />;
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        {user.role === "vendor" ? (
          <>
            <Route path="/search" element={<SearchResults />} />
            <Route path="/orders" element={<OrderHistory />} />
            <Route path="/saved" element={<SavedListings />} />
            <Route path="/profile" element={<ProfileSettings />} />
            <Route path="*" element={<Navigate to="/search" replace />} />
          </>
        ) : (
          <>
            <Route path="/dashboard" element={<SupplierDashboard />} />
            <Route path="/profile" element={<ProfileSettings />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </>
        )}
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;