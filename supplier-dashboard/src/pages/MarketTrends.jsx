import { TrendingUp, TrendingDown, Flame } from "lucide-react";
import { useSupplierData } from "../hooks/useSupplierData";

function TrendHighlightCard({ label, trend, icon: Icon, tone }) {
  if (!trend) return null;
  return (
    <div className="panel flex items-start gap-4 p-4">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px]"
        style={{ backgroundColor: tone.bg }}
      >
        <Icon size={19} style={{ color: tone.fg }} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-ink-muted">{label}</p>
        <p className="mt-0.5 truncate text-base font-semibold text-ink">
          {trend.product}
        </p>
        <p className="tnum mt-0.5 text-xs text-ink-muted">
          {trend.category} ·{" "}
          <span
            className={trend.direction === "up" ? "text-status-green" : "text-status-red"}
          >
            {trend.direction === "up" ? "+" : ""}
            {trend.change}%
          </span>
        </p>
      </div>
    </div>
  );
}

function MarketTrends() {
  const { marketTrends } = useSupplierData();

  const sorted = [...marketTrends].sort((a, b) => b.change - a.change);
  const topGainer = sorted[0];
  const topDecliner = sorted[sorted.length - 1];
  const mostActive = [...marketTrends].sort(
    (a, b) => Math.abs(b.change) - Math.abs(a.change)
  )[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-ink">Market Trends</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Demand shifts, price fluctuations, and trending products across
          nearby mandis, today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <TrendHighlightCard
          label="Top Gainer"
          trend={topGainer}
          icon={TrendingUp}
          tone={{ bg: "rgb(225,238,222)", fg: "rgb(74,124,89)" }}
        />
        <TrendHighlightCard
          label="Biggest Drop"
          trend={topDecliner}
          icon={TrendingDown}
          tone={{ bg: "rgb(248,226,222)", fg: "rgb(165,76,67)" }}
        />
        <TrendHighlightCard
          label="Most Trending"
          trend={mostActive}
          icon={Flame}
          tone={{ bg: "rgb(250,238,219)", fg: "rgb(176,132,56)" }}
        />
      </div>

      <div className="panel overflow-hidden">
        <div className="border-b border-tan px-5 py-4">
          <h2 className="text-sm font-semibold text-ink">Product Demand &amp; Price Movement</h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            How buyer demand and mandi pricing are shifting for your catalog.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-tan text-xs uppercase tracking-wide text-ink-muted">
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Demand Change</th>
              </tr>
            </thead>
            <tbody>
              {marketTrends.map((trend) => (
                <tr key={trend.product} className="border-b border-tan last:border-0">
                  <td className="px-5 py-3 font-medium text-ink">{trend.product}</td>
                  <td className="px-5 py-3 text-ink-soft">{trend.category}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`tnum inline-flex items-center gap-1 font-medium ${
                        trend.direction === "up"
                          ? "text-status-green"
                          : "text-status-red"
                      }`}
                    >
                      {trend.direction === "up" ? (
                        <TrendingUp size={14} />
                      ) : (
                        <TrendingDown size={14} />
                      )}
                      {trend.direction === "up" ? "+" : ""}
                      {trend.change}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MarketTrends;
