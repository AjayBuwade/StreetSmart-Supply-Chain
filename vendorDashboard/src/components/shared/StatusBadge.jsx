const STATUS_STYLES = {
  Placed: "bg-status-amber-bg text-status-amber",
  Confirmed: "bg-status-blue-bg text-status-blue",
  Packed: "bg-status-purple-bg text-status-purple",
  "Out for Delivery": "bg-sage-light/30 text-sage-dark",
  Delivered: "bg-status-green-bg text-status-green",
  Rejected: "bg-status-red-bg text-status-red",
  "In Stock": "bg-status-green-bg text-status-green",
  "Low Stock": "bg-status-amber-bg text-status-amber",
  "Out of Stock": "bg-status-red-bg text-status-red",
};

// `status` always drives the color (so the same fulfilment stage always
// reads the same color in both portals). `label`, if given, overrides only
// the displayed text — used by the Supplier portal to show its original
// "Pending"/"Accepted" wording for the canonical "Placed"/"Confirmed" stages.
function StatusBadge({ status, label, className = "" }) {
  const style = STATUS_STYLES[status] || "bg-tan-light text-ink-soft";
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${style} ${className}`}
    >
      {label ?? status}
    </span>
  );
}

export default StatusBadge;
