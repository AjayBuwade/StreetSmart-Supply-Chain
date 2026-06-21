// src/data/dummyListings.js
//
// WHY THIS FILE EXISTS:
// This stands in for what GET /api/listings?item=Onion&area=Indore will return
// from the backend in Week 2. Shaping it exactly like the MongoDB schema now
// means swapping dummy data for real API data later is a one-line change in
// SearchResults.jsx, not a rewrite of every component that reads this data.

const dummyListings = [
  {
    _id: "1",
    supplierId: "s1",
    supplierName: "Ramesh Traders",
    itemName: "Onion",
    pricePerUnit: 28,
    unit: "kg",
    quantityAvailable: 500,
    area: "Sarafa Bazaar, Indore",
    updatedAt: "2026-06-21T06:30:00Z",
  },
  {
    _id: "2",
    supplierId: "s2",
    supplierName: "Patel Wholesale",
    itemName: "Onion",
    pricePerUnit: 25,
    unit: "kg",
    quantityAvailable: 200,
    area: "Rajwada Market, Indore",
    updatedAt: "2026-06-21T07:45:00Z",
  },
  {
    _id: "3",
    supplierId: "s3",
    supplierName: "Shree Krishna Mandi Supply",
    itemName: "Onion",
    pricePerUnit: 30,
    unit: "kg",
    quantityAvailable: 50,
    area: "Sarafa Bazaar, Indore",
    updatedAt: "2026-06-20T18:00:00Z",
  },
  {
    _id: "4",
    supplierId: "s4",
    supplierName: "Indore Fresh Produce Co.",
    itemName: "Tomato",
    pricePerUnit: 22,
    unit: "kg",
    quantityAvailable: 0,
    area: "Sarafa Bazaar, Indore",
    updatedAt: "2026-06-21T08:00:00Z",
  },
];

export default dummyListings;