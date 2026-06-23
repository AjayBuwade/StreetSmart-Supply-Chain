import { Link } from "react-router-dom";
import { Plus, Tag, ClipboardList } from "lucide-react";

const actions = [
  {
    label: "Add Product",
    icon: Plus,
    to: "/products?action=add",
    variant: "primary",
  },
  {
    label: "Update Price",
    icon: Tag,
    to: "/price-updates",
    variant: "secondary",
  },
  {
    label: "View Orders",
    icon: ClipboardList,
    to: "/orders",
    variant: "secondary",
  },
];

function QuickActions() {
  return (
    <div className="panel p-5">
      <h2 className="mb-4 text-sm font-semibold text-ink">Quick Actions</h2>
      <div className="flex flex-col gap-2.5">
        {actions.map(({ label, icon: Icon, to, variant }) => (
          <Link
            key={label}
            to={to}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 text-sm ${
              variant === "primary" ? "btn-primary" : "btn-secondary"
            }`}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;
