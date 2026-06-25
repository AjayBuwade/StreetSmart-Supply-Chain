import { useMemo, useState } from "react";
import OrderCard from "../../components/shared/OrderCard";
import { useAppData } from "../../hooks/useAppData";
import { supplierStatusLabel } from "../../utils/format";

// Canonical status values used for filtering — translated to the
// Supplier portal's original wording only for the tab button text.
const TABS = ["All", "Placed", "Confirmed", "Packed", "Out for Delivery", "Delivered", "Rejected"];

function Orders() {
  const { supplierOrders, acceptOrder, rejectOrder, advanceOrder } = useAppData();
  const [activeTab, setActiveTab] = useState("All");

  const counts = useMemo(() => {
    const map = { All: supplierOrders.length };
    TABS.slice(1).forEach((status) => {
      map[status] = supplierOrders.filter((o) => o.status === status).length;
    });
    return map;
  }, [supplierOrders]);

  const visibleOrders = useMemo(() => {
    const filtered =
      activeTab === "All"
        ? supplierOrders
        : supplierOrders.filter((o) => o.status === activeTab);
    return [...filtered].sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));
  }, [supplierOrders, activeTab]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-ink">Incoming Orders</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Review, accept, and track orders placed by vendors.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-tan pb-3">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === tab
                ? "bg-sage text-white"
                : "border border-tan bg-white text-ink-soft hover:bg-tan-light"
            }`}
          >
            {tab === "All" ? "All" : supplierStatusLabel(tab)}
            <span
              className={`tnum rounded-full px-1.5 text-[11px] ${
                activeTab === tab ? "bg-white/20" : "bg-tan-light"
              }`}
            >
              {counts[tab]}
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {visibleOrders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            perspective="supplier"
            onAccept={acceptOrder}
            onReject={rejectOrder}
            onAdvance={advanceOrder}
          />
        ))}

        {visibleOrders.length === 0 && (
          <div className="panel flex flex-col items-center justify-center px-6 py-16 text-center">
            <p className="text-sm font-medium text-ink">No orders here yet</p>
            <p className="mt-1 text-sm text-ink-muted">
              Orders matching "{supplierStatusLabel(activeTab)}" will show up in this list.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
