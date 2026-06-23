
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { to: "/search", label: "Search", icon: "🔍" },
  { to: "/orders", label: "Orders", icon: "📦" },
  { to: "/saved", label: "Saved", icon: "⭐" },
  { to: "/profile", label: "Profile & Settings", icon: "⚙️" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();

  return (
    <div
      className={`h-screen bg-sage flex flex-col transition-all duration-200 ${
        collapsed ? "w-16" : "w-56"
      }`}
    >
      <div className="flex items-center justify-between px-3 py-4">
        {!collapsed && (
          <span className="text-cream font-bold text-lg">StreetSmart</span>
        )}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="text-cream/80 hover:text-cream text-sm px-2 py-1"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? "»" : "«"}
        </button>
      </div>

      <nav className="flex-1 flex flex-col gap-1 px-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-cream text-sage"
                  : "text-cream/90 hover:bg-sage-light"
              }`
            }
          >
            <span>{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-cream/20">
        {!collapsed && (
          <p className="text-cream/80 text-xs mb-2 truncate">
            {user?.name} · {user?.role}
          </p>
        )}
        <button
          onClick={logout}
          className="text-cream/80 hover:text-cream text-sm"
        >
          {collapsed ? "⏻" : "Log out"}
        </button>
      </div>
    </div>
  );
}