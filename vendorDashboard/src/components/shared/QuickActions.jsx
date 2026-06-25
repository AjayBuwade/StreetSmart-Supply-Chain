import { Link } from "react-router-dom";

/**
 * Generic quick-action button list used by both dashboards. Each page
 * supplies its own `actions` array — only the rendering is shared.
 */
function QuickActions({ actions, title = "Quick Actions" }) {
  return (
    <div className="panel p-5">
      <h2 className="mb-4 text-sm font-semibold text-ink">{title}</h2>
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
