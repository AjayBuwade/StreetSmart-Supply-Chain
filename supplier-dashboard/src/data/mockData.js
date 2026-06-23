// Mock data layer for the Supplier Dashboard.
// In a production build this would be replaced by API calls.

// Generates an ISO timestamp relative to "now" so the dashboard always reads
// naturally (Today / Yesterday / dd Mon) no matter when it's opened.
function relativeTime(daysAgo, hour, minute) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

export const supplier = {
  name: "Ramesh Agro Traders",
  contact: "Ramesh Patel",
  location: "Indore, Madhya Pradesh",
  email: "ramesh.agro@example.com",
  phone: "+91 98765 43210",
  gstVerified: true,
};

export const ORDER_STATUSES = [
  "Pending",
  "Accepted",
  "Packed",
  "Out for Delivery",
  "Delivered",
];

export let products = [
  {
    id: "P-1001",
    name: "Onion (Nasik Red)",
    category: "Vegetables",
    price: 26,
    unit: "kg",
    stock: 4200,
    lowStockAt: 500,
    lastUpdated: relativeTime(0, 8, 15),
  },
  {
    id: "P-1002",
    name: "Potato (Agra)",
    category: "Vegetables",
    price: 18,
    unit: "kg",
    stock: 6100,
    lowStockAt: 800,
    lastUpdated: relativeTime(1, 17, 40),
  },
  {
    id: "P-1003",
    name: "Tomato (Hybrid)",
    category: "Vegetables",
    price: 32,
    unit: "kg",
    stock: 1450,
    lowStockAt: 500,
    lastUpdated: relativeTime(0, 7, 5),
  },
  {
    id: "P-1004",
    name: "Wheat (Sharbati)",
    category: "Grains",
    price: 24.5,
    unit: "kg",
    stock: 18500,
    lowStockAt: 2000,
    lastUpdated: relativeTime(2, 11, 20),
  },
  {
    id: "P-1005",
    name: "Basmati Rice (1121)",
    category: "Grains",
    price: 78,
    unit: "kg",
    stock: 9200,
    lowStockAt: 1000,
    lastUpdated: relativeTime(3, 14, 50),
  },
  {
    id: "P-1006",
    name: "Toor Dal",
    category: "Pulses",
    price: 142,
    unit: "kg",
    stock: 3100,
    lowStockAt: 500,
    lastUpdated: relativeTime(0, 9, 0),
  },
  {
    id: "P-1007",
    name: "Refined Sunflower Oil",
    category: "Edible Oil",
    price: 118,
    unit: "litre",
    stock: 2600,
    lowStockAt: 400,
    lastUpdated: relativeTime(4, 10, 10),
  },
  {
    id: "P-1008",
    name: "Turmeric (Sangli)",
    category: "Spices",
    price: 165,
    unit: "kg",
    stock: 360,
    lowStockAt: 400,
    lastUpdated: relativeTime(1, 12, 30),
  },
  {
    id: "P-1009",
    name: "Iodised Salt",
    category: "Essentials",
    price: 14,
    unit: "kg",
    stock: 12400,
    lowStockAt: 1500,
    lastUpdated: relativeTime(6, 9, 45),
  },
  {
    id: "P-1010",
    name: "Chana Dal",
    category: "Pulses",
    price: 96,
    unit: "kg",
    stock: 2750,
    lowStockAt: 500,
    lastUpdated: relativeTime(2, 16, 5),
  },
];

export const orders = [
  {
    id: "ORD-58231",
    vendor: "Shree Krishna Kirana Store",
    vendorLocation: "Bhopal, MP",
    product: "Onion (Nasik Red)",
    quantity: 500,
    unit: "kg",
    deliveryPreference: "Tomorrow, before 10:00 AM",
    amount: 13000,
    status: "Pending",
    placedAt: relativeTime(0, 7, 50),
  },
  {
    id: "ORD-58230",
    vendor: "Patel Wholesale Mart",
    vendorLocation: "Ujjain, MP",
    product: "Basmati Rice (1121)",
    quantity: 200,
    unit: "kg",
    deliveryPreference: "Within 2 days",
    amount: 15600,
    status: "Pending",
    placedAt: relativeTime(0, 7, 10),
  },
  {
    id: "ORD-58227",
    vendor: "Annapurna Grocers",
    vendorLocation: "Indore, MP",
    product: "Toor Dal",
    quantity: 150,
    unit: "kg",
    deliveryPreference: "This evening",
    amount: 21300,
    status: "Accepted",
    placedAt: relativeTime(1, 18, 30),
  },
  {
    id: "ORD-58225",
    vendor: "Maa Bhagwati Traders",
    vendorLocation: "Dewas, MP",
    product: "Refined Sunflower Oil",
    quantity: 100,
    unit: "litre",
    deliveryPreference: "Within 3 days",
    amount: 11800,
    status: "Packed",
    placedAt: relativeTime(1, 14, 15),
  },
  {
    id: "ORD-58222",
    vendor: "Gupta Provision Store",
    vendorLocation: "Indore, MP",
    product: "Potato (Agra)",
    quantity: 800,
    unit: "kg",
    deliveryPreference: "Tomorrow morning",
    amount: 14400,
    status: "Out for Delivery",
    placedAt: relativeTime(1, 9, 45),
  },
  {
    id: "ORD-58218",
    vendor: "Sanjay General Store",
    vendorLocation: "Dhar, MP",
    product: "Wheat (Sharbati)",
    quantity: 1000,
    unit: "kg",
    deliveryPreference: "Within 5 days",
    amount: 24500,
    status: "Delivered",
    placedAt: relativeTime(3, 10, 0),
  },
  {
    id: "ORD-58215",
    vendor: "Om Sai Kirana",
    vendorLocation: "Indore, MP",
    product: "Turmeric (Sangli)",
    quantity: 60,
    unit: "kg",
    deliveryPreference: "Within 2 days",
    amount: 9900,
    status: "Rejected",
    placedAt: relativeTime(4, 12, 30),
  },
];

export const priceAlerts = [
  {
    id: "AL-1",
    type: "demand-up",
    message: "Onion demand increased by 12% today across Indore region.",
    product: "Onion (Nasik Red)",
  },
  {
    id: "AL-2",
    type: "price-drop",
    message: "Tomato mandi rates dropped 6% — consider reviewing your price.",
    product: "Tomato (Hybrid)",
  },
  {
    id: "AL-3",
    type: "low-stock",
    message: "Turmeric (Sangli) is close to your low-stock threshold.",
    product: "Turmeric (Sangli)",
  },
];

export const revenueTrend = [
  { day: "Mon", revenue: 38500 },
  { day: "Tue", revenue: 42100 },
  { day: "Wed", revenue: 39800 },
  { day: "Thu", revenue: 46300 },
  { day: "Fri", revenue: 51200 },
  { day: "Sat", revenue: 58900 },
  { day: "Sun", revenue: 47650 },
];

export const categoryShare = [
  { category: "Vegetables", value: 34 },
  { category: "Grains", value: 26 },
  { category: "Pulses", value: 18 },
  { category: "Edible Oil", value: 12 },
  { category: "Spices", value: 6 },
  { category: "Essentials", value: 4 },
];

export const topProducts = [
  { name: "Onion (Nasik Red)", unitsSold: 8400, revenue: 218400 },
  { name: "Basmati Rice (1121)", unitsSold: 3100, revenue: 241800 },
  { name: "Wheat (Sharbati)", unitsSold: 6200, revenue: 151900 },
  { name: "Toor Dal", unitsSold: 1850, revenue: 262700 },
  { name: "Refined Sunflower Oil", unitsSold: 1400, revenue: 165200 },
];

export const marketTrends = [
  { product: "Onion (Nasik Red)", category: "Vegetables", change: 12, direction: "up" },
  { product: "Tomato (Hybrid)", category: "Vegetables", change: -6, direction: "down" },
  { product: "Basmati Rice (1121)", category: "Grains", change: 4, direction: "up" },
  { product: "Refined Sunflower Oil", category: "Edible Oil", change: -2, direction: "down" },
  { product: "Toor Dal", category: "Pulses", change: 8, direction: "up" },
  { product: "Turmeric (Sangli)", category: "Spices", change: 3, direction: "up" },
];
