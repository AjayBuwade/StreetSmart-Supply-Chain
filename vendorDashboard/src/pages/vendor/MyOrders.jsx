import { useMemo, useState, Fragment } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import StatusBadge from "../../components/shared/StatusBadge";
import OrderCard from "../../components/shared/OrderCard";
import { useAppData } from "../../hooks/useAppData";
import { formatCurrency, formatDateTime } from "../../utils/format";

const TABS = ["All", "Placed", "Confirmed", "Packed", "Out for Delivery", "Delivered", "Rejected"];

function MyOrders() {
  const { vendorOrders } = useAppData();
  const [activeTab, setActiveTab] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  const counts = useMemo(() => {
    const map = { All: vendorOrders.length };
    TABS.slice(1).forEach((status) => {
      map[status] = vendorOrders.filter((o) => o.status === status).length;
    });
    return map;
  }, [vendorOrders]);

  const visibleOrders = useMemo(() => {
    const filtered =
      activeTab === "All" ? vendorOrders : vendorOrders.filter((o) => o.status === activeTab);
    return [...filtered].sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));
  }, [vendorOrders, activeTab]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-ink">My Orders</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Track every order you've placed, from confirmation to delivery.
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
            {tab}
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

      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-tan bg-cream/60 text-xs uppercase tracking-wide text-ink-muted">
                <th className="px-5 py-3 font-medium">Order ID</th>
                <th className="px-5 py-3 font-medium">Supplier</th>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Quantity</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Track</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map((order) => {
                const expanded = expandedId === order.id;
                return (
                  <Fragment key={order.id}>
                    <tr
                      onClick={() => setExpandedId(expanded ? null : order.id)}
                      className="cursor-pointer border-b border-tan last:border-0 hover:bg-cream/40"
                    >
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-ink">{order.id}</p>
                        <p className="text-xs text-ink-muted">{formatDateTime(order.placedAt)}</p>
                      </td>
                      <td className="px-5 py-3.5 text-ink-soft">{order.supplierName}</td>
                      <td className="px-5 py-3.5 text-ink-soft">{order.product}</td>
                      <td className="tnum px-5 py-3.5 text-ink-soft">
                        {order.quantity} {order.unit}
                      </td>
                      <td className="tnum px-5 py-3.5 font-medium text-ink">
                        {formatCurrency(order.amount)}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right text-ink-muted">
                        {expanded ? (
                          <ChevronUp size={16} className="inline" />
                        ) : (
                          <ChevronDown size={16} className="inline" />
                        )}
                      </td>
                    </tr>
                    {expanded && (
                      <tr className="border-b border-tan bg-cream/30">
                        <td colSpan={7} className="p-4">
                          <OrderCard order={order} perspective="vendor" />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}

              {visibleOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-ink-muted">
                    No orders match this filter.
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

export default MyOrders;
