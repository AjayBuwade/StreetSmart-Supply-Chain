import { useMemo } from "react";
import { Wallet, ClipboardList, Award } from "lucide-react";
import { useAppData } from "../../hooks/useAppData";
import { formatCurrency } from "../../utils/format";

function VendorAnalytics() {
  const { vendorOrders, vendorStats } = useAppData();

  const topPurchasedProducts = useMemo(() => {
    const totals = new Map();
    for (const order of vendorOrders) {
      if (order.status === "Rejected") continue;
      const existing = totals.get(order.product) || {
        quantity: 0,
        unit: order.unit,
        amount: 0,
      };
      existing.quantity += order.quantity;
      existing.amount += order.amount;
      totals.set(order.product, existing);
    }
    return [...totals.entries()]
      .map(([product, data]) => ({ product, ...data }))
      .sort((a, b) => b.amount - a.amount);
  }, [vendorOrders]);

  const mostOrderedSupplier = useMemo(() => {
    const counts = new Map();
    for (const order of vendorOrders) {
      if (order.status === "Rejected") continue;
      counts.set(order.supplierName, (counts.get(order.supplierName) || 0) + 1);
    }
    let best = null;
    for (const [name, count] of counts.entries()) {
      if (!best || count > best.count) best = { name, count };
    }
    return best;
  }, [vendorOrders]);

  const cards = [
    {
      icon: Wallet,
      label: "Monthly Spending",
      value: formatCurrency(vendorStats.monthlySpending),
      sublabel: "This calendar month",
      accent: { bg: "rgb(233,225,240)", fg: "rgb(120,98,140)" },
    },
    {
      icon: ClipboardList,
      label: "Total Orders",
      value: vendorStats.totalOrders,
      sublabel: "Placed on AgriSource",
      accent: { bg: "rgb(222,230,242)", fg: "rgb(76,99,133)" },
    },
    {
      icon: Award,
      label: "Most Ordered Supplier",
      value: mostOrderedSupplier ? mostOrderedSupplier.name : "—",
      sublabel: mostOrderedSupplier ? `${mostOrderedSupplier.count} orders` : "No orders yet",
      accent: { bg: "rgb(225,238,222)", fg: "rgb(74,124,89)" },
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-ink">Analytics</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          A simple look at your purchasing activity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="panel flex items-start gap-4 p-4">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px]"
              style={{ backgroundColor: card.accent.bg }}
            >
              <card.icon size={19} style={{ color: card.accent.fg }} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-ink-muted">{card.label}</p>
              <p className="tnum mt-0.5 truncate text-xl font-semibold text-ink">
                {card.value}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">{card.sublabel}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="panel overflow-hidden">
        <div className="border-b border-tan px-5 py-4">
          <h2 className="text-sm font-semibold text-ink">Top Purchased Products</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-tan text-xs uppercase tracking-wide text-ink-muted">
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Total Quantity</th>
                <th className="px-5 py-3 font-medium">Total Spent</th>
              </tr>
            </thead>
            <tbody>
              {topPurchasedProducts.map((item) => (
                <tr key={item.product} className="border-b border-tan last:border-0">
                  <td className="px-5 py-3 font-medium text-ink">{item.product}</td>
                  <td className="tnum px-5 py-3 text-ink-soft">
                    {item.quantity.toLocaleString("en-IN")} {item.unit}
                  </td>
                  <td className="tnum px-5 py-3 font-medium text-ink">
                    {formatCurrency(item.amount)}
                  </td>
                </tr>
              ))}
              {topPurchasedProducts.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-5 py-8 text-center text-ink-muted">
                    No purchases yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default VendorAnalytics;
