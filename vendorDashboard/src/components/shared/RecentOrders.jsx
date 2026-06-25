import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import { formatCurrency } from "../../utils/format";

/**
 * Generic "Recent Orders" table used by both dashboards. The Supplier
 * portal lists its vendors; the Vendor portal lists its suppliers — same
 * table, different counterparty column — so there's one implementation
 * instead of two near-identical copies.
 */
function RecentOrders({ orders, partyLabel, getPartyName, viewAllPath, getStatusLabel }) {
  return (
    <div className="panel">
      <div className="flex items-center justify-between border-b border-tan px-5 py-4">
        <h2 className="text-sm font-semibold text-ink">Recent Orders</h2>
        <Link to={viewAllPath} className="text-sm font-medium text-sage-dark hover:underline">
          View all orders
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-tan text-xs uppercase tracking-wide text-ink-muted">
              <th className="px-5 py-3 font-medium">{partyLabel}</th>
              <th className="px-5 py-3 font-medium">Product</th>
              <th className="px-5 py-3 font-medium">Quantity</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-tan last:border-0 hover:bg-cream/60"
              >
                <td className="px-5 py-3 font-medium text-ink">{getPartyName(order)}</td>
                <td className="px-5 py-3 text-ink-soft">{order.product}</td>
                <td className="tnum px-5 py-3 text-ink-soft">
                  {order.quantity} {order.unit}
                </td>
                <td className="tnum px-5 py-3 font-medium text-ink">
                  {formatCurrency(order.amount)}
                </td>
                <td className="px-5 py-3">
                  <StatusBadge
                    status={order.status}
                    label={getStatusLabel ? getStatusLabel(order) : undefined}
                  />
                </td>
              </tr>
            ))}

            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-ink-muted">
                  No orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentOrders;
