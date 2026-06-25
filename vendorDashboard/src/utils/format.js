function isSameDay(a, b) {
  return a.toDateString() === b.toDateString();
}

export function formatDateTime(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  const time = date
    .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })
    .toUpperCase();

  if (isSameDay(date, now)) return `Today, ${time}`;
  if (isSameDay(date, yesterday)) return `Yesterday, ${time}`;

  const day = date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });
  return `${day}, ${time}`;
}

export function isToday(isoString) {
  return isSameDay(new Date(isoString), new Date());
}

export function isThisMonth(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
}

export function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function stockStatus(stock, lowStockAt) {
  if (stock <= 0) return "Out of Stock";
  if (stock <= lowStockAt) return "Low Stock";
  return "In Stock";
}

// The platform stores ONE canonical order status ("Placed", "Confirmed", ...)
// shared by both portals — there is no parallel/duplicate status field.
// The Supplier portal's existing wording ("Pending", "Accepted") predates the
// Vendor integration, so this maps the canonical value to that original
// display text without touching how the status is stored or compared.
const SUPPLIER_STATUS_LABELS = {
  Placed: "Pending",
  Confirmed: "Accepted",
};

export function supplierStatusLabel(status) {
  return SUPPLIER_STATUS_LABELS[status] ?? status;
}
