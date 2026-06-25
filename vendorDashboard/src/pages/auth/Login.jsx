import { useNavigate } from "react-router-dom";
import { Boxes, Package, ShoppingCart, ArrowRight } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const ROLES = [
  {
    role: "supplier",
    title: "I'm a Supplier",
    description:
      "List your products, manage prices and stock, and fulfil incoming orders from vendors.",
    icon: Package,
    bullets: ["Manage your catalog", "Accept & track orders", "See market trends"],
  },
  {
    role: "vendor",
    title: "I'm a Vendor",
    description:
      "Search the marketplace, compare suppliers, and place and track your orders.",
    icon: ShoppingCart,
    bullets: ["Search products & suppliers", "Place & track orders", "Save trusted suppliers"],
  },
];

function Login() {
  const navigate = useNavigate();
  const { loginAs } = useAuth();

  function handleSelect(role) {
    loginAs(role);
    navigate(`/${role}/dashboard`, { replace: true });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-10">
      <div className="w-full max-w-3xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-[10px] bg-sage">
            <Boxes size={24} className="text-white" strokeWidth={2} />
          </div>
          <h1 className="text-2xl font-semibold text-ink">AgriSource</h1>
          <p className="mt-1 text-sm text-ink-muted">
            The B2B marketplace connecting raw material suppliers and vendors.
          </p>
        </div>

        <div className="panel p-6">
          <h2 className="text-sm font-semibold text-ink">Continue as</h2>
          <p className="mt-0.5 text-sm text-ink-muted">
            Choose how you'll be using AgriSource. You can switch portals any
            time from the sidebar.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ROLES.map(({ role, title, description, icon: Icon, bullets }) => (
              <button
                key={role}
                type="button"
                onClick={() => handleSelect(role)}
                className="group flex flex-col items-start rounded-[10px] border border-tan bg-white p-5 text-left transition-colors hover:border-sage hover:bg-cream/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-sage-light/30">
                  <Icon size={20} className="text-sage-dark" />
                </div>
                <h3 className="mt-3 text-base font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{description}</p>
                <ul className="mt-3 space-y-1">
                  {bullets.map((b) => (
                    <li key={b} className="text-xs text-ink-soft">
                      &middot; {b}
                    </li>
                  ))}
                </ul>
                <span className="mt-4 flex items-center gap-1.5 text-sm font-medium text-sage-dark">
                  Continue
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-ink-muted">
          This is a demo login — no password required. Selecting a role signs
          you in as that portal's demo account.
        </p>
      </div>
    </div>
  );
}

export default Login;
