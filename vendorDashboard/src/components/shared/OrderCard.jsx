import { Check, X, MapPin, Truck, PackageCheck } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { formatCurrency, formatDateTime, supplierStatusLabel } from "../../utils/format";
import { ORDER_FLOW } from "../../data/mockData";

const NEXT_STAGE_LABEL = {
  Confirmed: "Mark as Packed",
  Packed: "Mark as Out for Delivery",
  "Out for Delivery": "Mark as Delivered",
};

function OrderStepper({ status, isSupplierView }) {
  if (status === "Rejected") {
    return (
      <p className="text-xs font-medium text-status-red">
        This order was rejected and is not part of the fulfilment flow.
      </p>
    );
  }

  const currentIndex = ORDER_FLOW.indexOf(status);

  return (
    <div className="flex items-center">
      {ORDER_FLOW.map((stage, i) => {
        const done = i <= currentIndex;
        return (
          <div key={stage} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold ${
                  done
                    ? "bg-sage text-white"
                    : "border border-tan bg-white text-ink-muted"
                }`}
              >
                {done ? <Check size={12} /> : i + 1}
              </div>
              <span
                className={`hidden text-[11px] sm:block ${
                  done ? "font-medium text-ink" : "text-ink-muted"
                }`}
              >
                {isSupplierView ? supplierStatusLabel(stage) : stage}
              </span>
            </div>
            {i < ORDER_FLOW.length - 1 && (
              <div
                className={`mx-1 h-[2px] flex-1 ${
                  i < currentIndex ? "bg-sage" : "bg-tan"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Shared order card used by BOTH portals:
 *  - perspective="supplier" → shows the vendor's name, with Accept/Reject
 *    and "Mark as next stage" controls (the supplier drives the order).
 *  - perspective="vendor"   → shows the supplier's name, read-only — the
 *    vendor tracks progress but doesn't control fulfilment.
 */
function OrderCard({ order, perspective = "supplier", onAccept, onReject, onAdvance }) {
  const isSupplierView = perspective === "supplier";
  const counterpartyName = isSupplierView ? order.vendorName : order.supplierName;
  const counterpartyLocation = isSupplierView ? order.vendorLocation : order.supplierLocation;
  const nextLabel = NEXT_STAGE_LABEL[order.status];

  return (
    <div className="panel p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-ink">{counterpartyName}</p>
            {counterpartyLocation && (
              <span className="flex items-center gap-1 text-xs text-ink-muted">
                <MapPin size={12} />
                {counterpartyLocation}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-ink-muted">
            {order.id} &middot; Placed {formatDateTime(order.placedAt)}
          </p>
        </div>
        <StatusBadge
          status={order.status}
          label={isSupplierView ? supplierStatusLabel(order.status) : undefined}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 rounded-[8px] bg-cream/70 p-4 sm:grid-cols-4">
        <div>
          <p className="text-xs text-ink-muted">Product</p>
          <p className="mt-0.5 text-sm font-medium text-ink">{order.product}</p>
        </div>
        <div>
          <p className="text-xs text-ink-muted">Quantity</p>
          <p className="tnum mt-0.5 text-sm font-medium text-ink">
            {order.quantity} {order.unit}
          </p>
        </div>
        <div>
          <p className="text-xs text-ink-muted">
            {order.deliveryType === "Pickup" ? "Pickup Preference" : "Delivery Preference"}
          </p>
          <p className="mt-0.5 text-sm font-medium text-ink">
            {order.deliveryPreference}
          </p>
        </div>
        <div>
          <p className="text-xs text-ink-muted">Total Amount</p>
          <p className="tnum mt-0.5 text-sm font-semibold text-ink">
            {formatCurrency(order.amount)}
          </p>
        </div>
      </div>

      {order.notes && (
        <p className="mt-3 rounded-[8px] border border-tan bg-cream/40 px-3 py-2 text-xs text-ink-soft">
          <span className="font-medium text-ink">Note:</span> {order.notes}
        </p>
      )}

      {isSupplierView && order.status === "Placed" ? (
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => onReject(order.id)}
            className="flex items-center gap-1.5 rounded-[8px] border border-tan px-4 py-2 text-sm font-medium text-status-red hover:bg-status-red-bg"
          >
            <X size={15} />
            Reject
          </button>
          <button
            type="button"
            onClick={() => onAccept(order.id)}
            className="btn-primary flex items-center gap-1.5 px-4 py-2 text-sm"
          >
            <Check size={15} />
            Accept
          </button>
        </div>
      ) : (
        <div className="mt-5">
          <OrderStepper status={order.status} isSupplierView={isSupplierView} />
          {isSupplierView && nextLabel && (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => onAdvance(order.id)}
                className="btn-secondary flex items-center gap-1.5 px-4 py-2 text-sm"
              >
                {order.status === "Out for Delivery" ? (
                  <PackageCheck size={15} />
                ) : (
                  <Truck size={15} />
                )}
                {nextLabel}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default OrderCard;
