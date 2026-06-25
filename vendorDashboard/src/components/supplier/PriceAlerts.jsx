import { TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";

const ICONS = {
  "demand-up": { icon: TrendingUp, fg: "rgb(74,124,89)", bg: "rgb(225,238,222)" },
  "price-drop": { icon: TrendingDown, fg: "rgb(165,76,67)", bg: "rgb(248,226,222)" },
  "low-stock": { icon: AlertTriangle, fg: "rgb(176,132,56)", bg: "rgb(250,238,219)" },
};

function PriceAlerts({ alerts }) {
  return (
    <div className="panel p-5">
      <h2 className="mb-4 text-sm font-semibold text-ink">Price &amp; Market Alerts</h2>
      <ul className="space-y-3">
        {alerts.map((alert) => {
          const meta = ICONS[alert.type] || ICONS["demand-up"];
          const Icon = meta.icon;
          return (
            <li key={alert.id} className="flex items-start gap-3">
              <div
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px]"
                style={{ backgroundColor: meta.bg }}
              >
                <Icon size={14} style={{ color: meta.fg }} />
              </div>
              <p className="text-sm leading-snug text-ink-soft">{alert.message}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default PriceAlerts;
