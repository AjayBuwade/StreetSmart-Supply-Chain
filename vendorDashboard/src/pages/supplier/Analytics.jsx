import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useAppData } from "../../hooks/useAppData";
import { formatCurrency, supplierStatusLabel } from "../../utils/format";
import StatusBadge from "../../components/shared/StatusBadge";

const PIE_COLORS = [
  "rgb(119, 136, 115)", // sage
  "rgb(161, 188, 152)", // sage-light
  "rgb(220, 207, 192)", // tan
  "rgb(76, 99, 133)", // status-blue
  "rgb(120, 98, 140)", // status-purple
  "rgb(176, 132, 56)", // status-amber
];

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-[8px] border border-tan bg-white px-3 py-2 text-xs shadow-md">
      <p className="font-medium text-ink">{label}</p>
      <p className="tnum text-ink-soft">{formatCurrency(payload[0].value)}</p>
    </div>
  );
}

// Canonical status values — displayed using the Supplier portal's
// original wording via supplierStatusLabel (Placed→Pending, Confirmed→Accepted).
const ORDER_STATUS_LIST = [
  "Placed",
  "Confirmed",
  "Packed",
  "Out for Delivery",
  "Delivered",
  "Rejected",
];

function Analytics() {
  const { revenueTrend, categoryShare, topProducts, supplierOrders } = useAppData();

  const orderStatusCounts = ORDER_STATUS_LIST.map((status) => ({
    status,
    count: supplierOrders.filter((o) => o.status === status).length,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-ink">Analytics</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          A weekly snapshot of sales and demand across your catalog.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="panel p-5 lg:col-span-2">
          <h2 className="mb-4 text-sm font-semibold text-ink">
            Revenue — Last 7 Days
          </h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={revenueTrend} barCategoryGap={28}>
              <CartesianGrid stroke="rgb(220,207,192)" vertical={false} />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={{ stroke: "rgb(220,207,192)" }}
                tick={{ fontSize: 12, fill: "rgb(132,137,130)" }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={48}
                tick={{ fontSize: 11, fill: "rgb(132,137,130)" }}
                tickFormatter={(v) => `₹${v / 1000}k`}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgb(235,227,216)" }} />
              <Bar dataKey="revenue" fill="rgb(119,136,115)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel p-5">
          <h2 className="mb-4 text-sm font-semibold text-ink">Sales by Category</h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={categoryShare}
                dataKey="value"
                nameKey="category"
                innerRadius={45}
                outerRadius={75}
                paddingAngle={2}
              >
                {categoryShare.map((entry, i) => (
                  <Cell key={entry.category} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <ul className="mt-2 space-y-1.5">
            {categoryShare.map((entry, i) => (
              <li
                key={entry.category}
                className="flex items-center justify-between text-xs"
              >
                <span className="flex items-center gap-2 text-ink-soft">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                  />
                  {entry.category}
                </span>
                <span className="tnum font-medium text-ink">{entry.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="panel p-5">
        <h2 className="mb-4 text-sm font-semibold text-ink">Order Statistics</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {orderStatusCounts.map(({ status, count }) => (
            <div
              key={status}
              className="rounded-[8px] border border-tan bg-cream/60 px-3 py-3"
            >
              <p className="tnum text-2xl font-semibold text-ink">{count}</p>
              <StatusBadge status={status} label={supplierStatusLabel(status)} className="mt-1.5" />
            </div>
          ))}
        </div>
      </div>

      <div className="panel overflow-hidden">
        <div className="border-b border-tan px-5 py-4">
          <h2 className="text-sm font-semibold text-ink">Top Performing Products</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-tan text-xs uppercase tracking-wide text-ink-muted">
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Units Sold (7d)</th>
                <th className="px-5 py-3 font-medium">Revenue (7d)</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p) => (
                <tr key={p.name} className="border-b border-tan last:border-0">
                  <td className="px-5 py-3 font-medium text-ink">{p.name}</td>
                  <td className="tnum px-5 py-3 text-ink-soft">
                    {p.unitsSold.toLocaleString("en-IN")}
                  </td>
                  <td className="tnum px-5 py-3 font-medium text-ink">
                    {formatCurrency(p.revenue)}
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

export default Analytics;
