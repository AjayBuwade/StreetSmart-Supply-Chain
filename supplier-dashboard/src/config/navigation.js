import {
  LayoutDashboard,
  Package,
  Tag,
  ClipboardList,
  TrendingUp,
  BarChart3,
  Settings,
} from "lucide-react";

// Single source of truth for sidebar / mobile-drawer navigation.
// Each item has its own dedicated route (no shared base paths or query
// params) so two items can never resolve to the same page.
export const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/products", label: "My Products", icon: Package },
  { to: "/price-updates", label: "Price Updates", icon: Tag },
  { to: "/orders", label: "Incoming Orders", icon: ClipboardList },
  { to: "/market-trends", label: "Market Trends", icon: TrendingUp },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];
