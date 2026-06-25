import { Package, ClipboardCheck, Clock, IndianRupee, Plus, Tag, ClipboardList } from "lucide-react";
import StatsCards from "../../components/shared/StatsCards";
import RecentOrders from "../../components/shared/RecentOrders";
import QuickActions from "../../components/shared/QuickActions";
import PriceAlerts from "../../components/supplier/PriceAlerts";
import { useAppData } from "../../hooks/useAppData";
import { formatCurrency, supplierStatusLabel } from "../../utils/format";

const QUICK_ACTIONS = [
  { label: "Add Product", icon: Plus, to: "/supplier/products?action=add", variant: "primary" },
  { label: "Update Price", icon: Tag, to: "/supplier/price-updates", variant: "secondary" },
  { label: "View Orders", icon: ClipboardList, to: "/supplier/orders", variant: "secondary" },
];

function SupplierDashboard() {
  const { supplierStats, supplierOrders, priceAlerts } = useAppData();

  const cards = [
    {
      icon: Package,
      label: "Total Products",
      value: supplierStats.totalProducts,
      sublabel: `${supplierStats.lowStockCount} running low on stock`,
      accent: { bg: "rgb(225,238,222)", fg: "rgb(74,124,89)" },
    },
    {
      icon: ClipboardCheck,
      label: "Active Orders",
      value: supplierStats.activeOrders,
      sublabel: "Confirmed through delivery",
      accent: { bg: "rgb(222,230,242)", fg: "rgb(76,99,133)" },
    },
    {
      icon: Clock,
      label: "Pending Orders",
      value: supplierStats.pendingOrders,
      sublabel: "Awaiting your response",
      accent: { bg: "rgb(250,238,219)", fg: "rgb(176,132,56)" },
    },
    {
      icon: IndianRupee,
      label: "Today's Revenue",
      value: formatCurrency(supplierStats.todaysRevenue),
      sublabel: "Across all confirmed orders",
      accent: { bg: "rgb(233,225,240)", fg: "rgb(120,98,140)" },
    },
  ];

  const recentOrders = [...supplierOrders]
    .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-ink">Dashboard</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Here's how your store is performing today.
        </p>
      </div>

      <StatsCards cards={cards} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentOrders
            orders={recentOrders}
            partyLabel="Vendor"
            getPartyName={(o) => o.vendorName}
            viewAllPath="/supplier/orders"
            getStatusLabel={(o) => supplierStatusLabel(o.status)}
          />
        </div>
        <div className="space-y-6">
          <QuickActions actions={QUICK_ACTIONS} />
          <PriceAlerts alerts={priceAlerts} />
        </div>
      </div>
    </div>
  );
}

export default SupplierDashboard;
