// src/pages/OrderHistory.jsx
//
// WHY THIS FILE EXISTS:
// Shows the vendor's past orders and their current status. Fetches from
// GET /api/orders/mine (built earlier in ordersAPI). Each order shows the
// item, quantity, price AT THE TIME of order (not the live listing price —
// see the priceAtOrder design decision in the Order schema), and status.

import { useState, useEffect } from "react";
import { ordersAPI } from "../services/api";

const STATUS_STYLES = {
  placed: "bg-tan text-sage",
  confirmed: "bg-sage-light text-sage",
  fulfilled: "bg-sage text-cream",
  cancelled: "bg-red-100 text-red-700",
};

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await ordersAPI.getMine();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, []);

  if (loading) {
    return <p className="text-sage/70 text-center mt-12">Loading your orders...</p>;
  }

  return (
    <div className="px-6 py-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-sage mb-6">Order history</h1>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 mb-4">
          {error}
        </p>
      )}

      {orders.length === 0 ? (
        <p className="text-sage/70 text-center mt-12">
          No orders yet. Head to Search to place your first order.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white border border-tan rounded-xl p-4 flex justify-between items-center"
            >
              <div>
                <h3 className="text-sage font-semibold">
                  {order.listingId?.itemName || "Item"}
                </h3>
                <p className="text-sm text-sage/70">
                  {order.quantity} {order.listingId?.unit || "units"} · ₹
                  {order.priceAtOrder} each
                </p>
                <p className="text-xs text-sage/50 mt-1">
                  Ordered {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span
                className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${
                  STATUS_STYLES[order.status] || "bg-tan text-sage"
                }`}
              >
                {order.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}