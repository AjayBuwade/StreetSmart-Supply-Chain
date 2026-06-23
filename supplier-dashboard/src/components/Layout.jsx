import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { LogOut, Boxes, X } from "lucide-react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { ToastViewport } from "./Toast";
import { useSupplierData } from "../hooks/useSupplierData";
import { navItems } from "../config/navigation";

function MobileDrawer({ open, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-40 lg:hidden ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-ink/40 transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      <div
        className={`absolute inset-y-0 left-0 flex w-64 flex-col bg-sage text-white transition-transform ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-white/15">
              <Boxes size={18} />
            </div>
            <span className="text-sm font-semibold">AgriSource</span>
          </div>
          <button onClick={onClose} aria-label="Close menu" className="p-1">
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <li key={label}>
                <NavLink
                  to={to}
                  end
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm font-medium",
                      isActive ? "bg-white text-sage-dark" : "text-white/90",
                    ].join(" ")
                  }
                >
                  <Icon size={17} />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-white/10 p-3">
          <button className="flex w-full items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm font-medium text-white/90">
            <LogOut size={17} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { toast } = useSupplierData();

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <div className="lg:pl-60">
        <Navbar onMenuClick={() => setDrawerOpen(true)} />
        <main className="px-4 py-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
      <ToastViewport toast={toast} />
    </div>
  );
}

export default Layout;
