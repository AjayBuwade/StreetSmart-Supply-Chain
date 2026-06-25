import {
  LayoutDashboard,
  Package,
  Tag,
  ClipboardList,
  TrendingUp,
  BarChart3,
  Settings,
  Search,
  Building2,
  Bookmark,
} from "lucide-react";

// Single source of truth for each portal's sidebar / mobile-drawer
// navigation. Every item has its own dedicated route — no shared base
// paths or query params — so two items can never resolve to the same page.
export const supplierNavItems = [
  { to: "/supplier/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/supplier/products", label: "My Products", icon: Package },
  { to: "/supplier/price-updates", label: "Price Updates", icon: Tag },
  { to: "/supplier/orders", label: "Incoming Orders", icon: ClipboardList },
  { to: "/supplier/market-trends", label: "Market Trends", icon: TrendingUp },
  { to: "/supplier/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/supplier/settings", label: "Settings", icon: Settings },
];

export const vendorNavItems = [
  { to: "/vendor/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/vendor/search", label: "Search Products", icon: Search },
  { to: "/vendor/suppliers", label: "Suppliers", icon: Building2 },
  { to: "/vendor/orders", label: "My Orders", icon: ClipboardList },
  { to: "/vendor/saved", label: "Saved Suppliers", icon: Bookmark },
  { to: "/vendor/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/vendor/settings", label: "Settings", icon: Settings },
];
