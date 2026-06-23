import StatsCards from "../components/StatsCards";
import RecentOrders from "../components/RecentOrders";
import QuickActions from "../components/QuickActions";
import PriceAlerts from "../components/PriceAlerts";
import { useSupplierData } from "../hooks/useSupplierData";

function Dashboard() {
  const { stats, orders, priceAlerts } = useSupplierData();

  const recentOrders = [...orders]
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

      <StatsCards stats={stats} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentOrders orders={recentOrders} />
        </div>
        <div className="space-y-6">
          <QuickActions />
          <PriceAlerts alerts={priceAlerts} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
