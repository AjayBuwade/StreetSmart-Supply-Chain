import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function RecentOrders({ orders }) {
  return (
    <div className="panel">
      <div className="flex items-center justify-between border-b border-tan px-5 py-4">
        <h2 className="text-sm font-semibold text-ink">Recent Orders</h2>
        <Link
          to="/orders"
          className="text-sm font-medium text-sage-dark hover:underline"
        >
          View all orders
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-tan text-xs uppercase tracking-wide text-ink-muted">
              <th className="px-5 py-3 font-medium">Vendor</th>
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
                <td className="px-5 py-3 font-medium text-ink">{order.vendor}</td>
                <td className="px-5 py-3 text-ink-soft">{order.product}</td>
                <td className="tnum px-5 py-3 text-ink-soft">
                  {order.quantity} {order.unit}
                </td>
                <td className="tnum px-5 py-3 font-medium text-ink">
                  ₹{order.amount.toLocaleString("en-IN")}
                </td>
                <td className="px-5 py-3">
                  <StatusBadge status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentOrders;
