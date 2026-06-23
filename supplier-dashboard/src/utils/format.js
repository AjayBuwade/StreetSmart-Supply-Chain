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

export function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function stockStatus(stock, lowStockAt) {
  if (stock <= 0) return "Out of Stock";
  if (stock <= lowStockAt) return "Low Stock";
  return "In Stock";
}
