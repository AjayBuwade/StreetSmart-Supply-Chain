import { LogOut, Boxes, ArrowLeftRight } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Sidebar({ navItems, portalLabel, switchTo }) {
  const navigate = useNavigate();
  const { loginAs, logout } = useAuth();

  function handleSwitch() {
    loginAs(switchTo.role);
    navigate(switchTo.to);
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col bg-sage text-white lg:flex">
      <div className="flex h-16 items-center gap-2 border-b border-white/10 px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-white/15">
          <Boxes size={18} strokeWidth={2} />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold tracking-wide">AgriSource</p>
          <p className="text-[11px] text-white/70">{portalLabel}</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <li key={label}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-white text-sage-dark"
                      : "text-white/90 hover:bg-sage-light/40",
                  ].join(" ")
                }
              >
                <Icon size={17} strokeWidth={2} />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-white/10 p-3">
        {switchTo && (
          <button
            type="button"
            onClick={handleSwitch}
            className="mb-1 flex w-full items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm font-medium text-white/90 transition-colors hover:bg-sage-light/40"
          >
            <ArrowLeftRight size={17} strokeWidth={2} />
            <span>{switchTo.label}</span>
          </button>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm font-medium text-white/90 transition-colors hover:bg-sage-light/40"
        >
          <LogOut size={17} strokeWidth={2} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
