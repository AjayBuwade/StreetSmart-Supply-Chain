import { Search, Bell, ChevronDown, Menu, User, Building2, Settings as SettingsIcon, LogOut } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSupplierData } from "../hooks/useSupplierData";
import { useClickOutside } from "../hooks/useClickOutside";
import { useDebounce } from "../hooks/useDebounce";

const PROFILE_MENU_ITEMS = [
  { label: "My Profile", to: "/settings", icon: User },
  { label: "Company Information", to: "/settings", icon: Building2 },
  { label: "Account Settings", to: "/settings", icon: SettingsIcon },
];

function Navbar({ onMenuClick }) {
  const navigate = useNavigate();
  const { profile, priceAlerts, products, showToast } = useSupplierData();

  // --- Profile dropdown -----------------------------------------------
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  useClickOutside(profileRef, () => setProfileOpen(false), profileOpen);

  // --- Notifications panel ----------------------------------------------
  const [notifOpen, setNotifOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(priceAlerts.length > 0);
  const notifRef = useRef(null);
  useClickOutside(notifRef, () => setNotifOpen(false), notifOpen);

  function toggleNotifications() {
    setNotifOpen((open) => {
      const next = !open;
      if (next) setHasUnread(false);
      return next;
    });
  }

  // --- Live product search ---------------------------------------------
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);
  const searchRef = useRef(null);
  useClickOutside(searchRef, () => setSearchTerm(""), searchTerm.trim().length > 0);

  const searchResults = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    if (!query) return [];
    return products
      .filter((p) => p.name.toLowerCase().includes(query))
      .slice(0, 6);
  }, [debouncedSearch, products]);

  const showSearchDropdown = searchTerm.trim().length > 0;

  function goToProduct(name) {
    setSearchTerm("");
    navigate(`/products?q=${encodeURIComponent(name)}`);
  }

  function handleLogoutClick() {
    setProfileOpen(false);
    showToast("Logged out successfully");
  }

  const initials = profile.contact
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-tan bg-white px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-[8px] p-2 text-ink-soft hover:bg-tan-light lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <div className="hidden flex-col leading-tight sm:flex">
          <span className="text-sm font-semibold text-ink">{profile.name}</span>
          <span className="text-xs text-ink-muted">{profile.location}</span>
        </div>
      </div>

      <div ref={searchRef} className="relative hidden max-w-md flex-1 md:block">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
        />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setSearchTerm("")}
          placeholder="Search products, orders, vendors..."
          className="w-full rounded-[8px] border border-tan bg-cream py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-sage focus:bg-white focus:outline-none"
        />

        <div
          className={`absolute left-0 right-0 top-full mt-2 origin-top rounded-[10px] border border-tan bg-white p-2 shadow-lg transition-all duration-150 ${
            showSearchDropdown
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-1 opacity-0"
          }`}
        >
          {searchResults.length > 0 ? (
            <ul className="max-h-80 space-y-0.5 overflow-y-auto">
              {searchResults.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => goToProduct(product.name)}
                    className="flex w-full items-center justify-between gap-3 rounded-[8px] px-2.5 py-2 text-left text-sm hover:bg-cream"
                  >
                    <span className="min-w-0 truncate text-ink">{product.name}</span>
                    <span className="shrink-0 text-xs text-ink-muted">
                      {product.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-2.5 py-3 text-sm text-ink-muted">
              No matching results found
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={toggleNotifications}
            className="relative rounded-[8px] p-2 text-ink-soft hover:bg-tan-light"
            aria-label="Notifications"
          >
            <Bell size={19} />
            {hasUnread && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-status-red" />
            )}
          </button>

          <div
            className={`absolute right-0 top-full mt-2 w-80 origin-top-right rounded-[10px] border border-tan bg-white p-2 shadow-lg transition-all duration-150 ${
              notifOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-1 opacity-0"
            }`}
          >
            <p className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Notifications
            </p>
            <ul className="max-h-72 space-y-1 overflow-y-auto">
              {priceAlerts.map((alert) => (
                <li
                  key={alert.id}
                  className="rounded-[8px] px-2 py-2 text-sm text-ink-soft hover:bg-cream"
                >
                  {alert.message}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((open) => !open)}
            className="flex items-center gap-2 rounded-[8px] border border-tan py-1.5 pl-1.5 pr-2.5 hover:bg-tan-light"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage text-xs font-semibold text-white">
              {initials}
            </span>
            <span className="hidden text-sm font-medium text-ink sm:inline">
              {profile.contact}
            </span>
            <ChevronDown size={15} className="hidden text-ink-muted sm:inline" />
          </button>

          <div
            className={`absolute right-0 top-full mt-2 w-56 origin-top-right rounded-[10px] border border-tan bg-white p-1.5 shadow-lg transition-all duration-150 ${
              profileOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-1 opacity-0"
            }`}
          >
            {PROFILE_MENU_ITEMS.map(({ label, to, icon: Icon }) => (
              <Link
                key={label}
                to={to}
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-sm text-ink-soft hover:bg-cream"
              >
                <Icon size={15} />
                {label}
              </Link>
            ))}
            <div className="my-1 border-t border-tan" />
            <button
              type="button"
              onClick={handleLogoutClick}
              className="flex w-full items-center gap-2.5 rounded-[8px] px-3 py-2 text-sm text-status-red hover:bg-status-red-bg"
            >
              <LogOut size={15} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
