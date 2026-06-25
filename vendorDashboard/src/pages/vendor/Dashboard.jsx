import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ClipboardList,
  Truck,
  Wallet,
  Bookmark,
  Search,
  ShoppingCart,
  Package,
} from "lucide-react";
import StatsCards from "../../components/shared/StatsCards";
import RecentOrders from "../../components/shared/RecentOrders";
import QuickActions from "../../components/shared/QuickActions";
import { useAppData } from "../../hooks/useAppData";
import { formatCurrency } from "../../utils/format";

const QUICK_ACTIONS = [
  { label: "Search Products", icon: Search, to: "/vendor/search", variant: "primary" },
  { label: "Place Order", icon: ShoppingCart, to: "/vendor/search", variant: "secondary" },
  { label: "Track Orders", icon: ClipboardList, to: "/vendor/orders", variant: "secondary" },
  { label: "Saved Suppliers", icon: Bookmark, to: "/vendor/saved", variant: "secondary" },
];

function VendorDashboard() {
  const { vendorStats, vendorOrders } = useAppData();

  const cards = [
    {
      icon: ClipboardList,
      label: "Total Orders",
      value: vendorStats.totalOrders,
      sublabel: "Placed on AgriSource",
      accent: { bg: "rgb(222,230,242)", fg: "rgb(76,99,133)" },
    },
    {
      icon: Truck,
      label: "Pending Deliveries",
      value: vendorStats.pendingDeliveries,
      sublabel: "Still in the fulfilment flow",
      accent: { bg: "rgb(250,238,219)", fg: "rgb(176,132,56)" },
    },
    {
      icon: Wallet,
      label: "Monthly Spending",
      value: formatCurrency(vendorStats.monthlySpending),
      sublabel: "This calendar month",
      accent: { bg: "rgb(233,225,240)", fg: "rgb(120,98,140)" },
    },
    {
      icon: Bookmark,
      label: "Saved Suppliers",
      value: vendorStats.savedSuppliersCount,
      sublabel: "In your shortlist",
      accent: { bg: "rgb(225,238,222)", fg: "rgb(74,124,89)" },
    },
  ];

  const recentOrders = [...vendorOrders]
    .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt))
    .slice(0, 5);

  const frequentlyPurchased = useMemo(() => {
    const totals = new Map();
    for (const order of vendorOrders) {
      if (order.status === "Rejected") continue;
      const existing = totals.get(order.product) || { quantity: 0, unit: order.unit, orders: 0 };
      existing.quantity += order.quantity;
      existing.orders += 1;
      totals.set(order.product, existing);
    }
    return [...totals.entries()]
      .map(([product, data]) => ({ product, ...data }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
  }, [vendorOrders]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-ink">Dashboard</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Here's an overview of your purchasing activity.
        </p>
      </div>

      <StatsCards cards={cards} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <RecentOrders
            orders={recentOrders}
            partyLabel="Supplier"
            getPartyName={(o) => o.supplierName}
            viewAllPath="/vendor/orders"
          />

          <div className="panel">
            <div className="border-b border-tan px-5 py-4">
              <h2 className="text-sm font-semibold text-ink">Frequently Purchased Items</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-tan text-xs uppercase tracking-wide text-ink-muted">
                    <th className="px-5 py-3 font-medium">Product</th>
                    <th className="px-5 py-3 font-medium">Total Ordered</th>
                    <th className="px-5 py-3 font-medium">Orders</th>
                  </tr>
                </thead>
                <tbody>
                  {frequentlyPurchased.map((item) => (
                    <tr key={item.product} className="border-b border-tan last:border-0">
                      <td className="px-5 py-3 font-medium text-ink">{item.product}</td>
                      <td className="tnum px-5 py-3 text-ink-soft">
                        {item.quantity.toLocaleString("en-IN")} {item.unit}
                      </td>
                      <td className="tnum px-5 py-3 text-ink-soft">{item.orders}</td>
                    </tr>
                  ))}
                  {frequentlyPurchased.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-5 py-8 text-center text-ink-muted">
                        <Package size={18} className="mx-auto mb-2 text-ink-muted" />
                        No orders yet —{" "}
                        <Link to="/vendor/search" className="text-sage-dark hover:underline">
                          browse products
                        </Link>{" "}
                        to get started.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <QuickActions actions={QUICK_ACTIONS} />
      </div>
    </div>
  );
}

export default VendorDashboard;
