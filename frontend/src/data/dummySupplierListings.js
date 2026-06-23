const dummySupplierListings = [
  {
    _id: "1",
    itemName: "Onion",
    pricePerUnit: 28,
    unit: "kg",
    quantityAvailable: 500,
    area: "Sarafa Bazaar, Indore",
    updatedAt: "2026-06-21T06:30:00Z",
  },
  {
    _id: "5",
    itemName: "Potato",
    pricePerUnit: 18,
    unit: "kg",
    quantityAvailable: 300,
    area: "Sarafa Bazaar, Indore",
    updatedAt: "2026-06-19T10:00:00Z", // stale on purpose — tests the "needs update" nudge
  },
];

export default dummySupplierListings;