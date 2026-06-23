const STATUS_STYLES = {
  Pending: "bg-status-amber-bg text-status-amber",
  Accepted: "bg-status-blue-bg text-status-blue",
  Packed: "bg-status-purple-bg text-status-purple",
  "Out for Delivery": "bg-sage-light/30 text-sage-dark",
  Delivered: "bg-status-green-bg text-status-green",
  Rejected: "bg-status-red-bg text-status-red",
  "In Stock": "bg-status-green-bg text-status-green",
  "Low Stock": "bg-status-amber-bg text-status-amber",
  "Out of Stock": "bg-status-red-bg text-status-red",
};

function StatusBadge({ status, className = "" }) {
  const style = STATUS_STYLES[status] || "bg-tan-light text-ink-soft";
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${style} ${className}`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
