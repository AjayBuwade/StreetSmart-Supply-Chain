// src/pages/SearchResults.jsx
//
// WHY THIS FILE EXISTS:
// This is the vendor's core screen — the entire price-transparency feature
// lives here. Right now it reads from dummyListings.js. In Week 2, the only
// change will be replacing the dummy import with a fetch call — the filtering,
// sorting, and rendering logic below stays as-is.

import { useState, useMemo } from "react";
import dummyListings from "../data/dummyListings";
import ListingCard from "../components/ListingCard";

export default function SearchResults() {
  const [searchTerm, setSearchTerm] = useState("Onion");
  const [sortBy, setSortBy] = useState("price"); // "price" | "recent"

  const results = useMemo(() => {
    let filtered = dummyListings.filter((listing) =>
      listing.itemName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortBy === "price") {
      filtered = [...filtered].sort((a, b) => a.pricePerUnit - b.pricePerUnit);
    } else if (sortBy === "recent") {
      filtered = [...filtered].sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
      );
    }

    return filtered;
  }, [searchTerm, sortBy]);

  function handleOrderClick(listing) {
    alert(`Order flow for "${listing.itemName}" from ${listing.supplierName} — wire this to the backend in Week 2.`);
  }

  return (
    <div className="min-h-screen bg-cream px-4 py-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-sage mb-4">
          Find raw materials near you
        </h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search item, e.g. Onion"
            className="flex-1 px-4 py-2 rounded-lg border border-tan bg-white text-sage focus:outline-none focus:ring-2 focus:ring-sage-light"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-lg border border-tan bg-white text-sage"
          >
            <option value="price">Lowest price</option>
            <option value="recent">Most recent</option>
          </select>
        </div>

        {results.length === 0 ? (
          <p className="text-sage/70 text-center mt-12">
            No suppliers found for "{searchTerm}". Try another item.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {results.map((listing) => (
              <ListingCard
                key={listing._id}
                listing={listing}
                onOrderClick={handleOrderClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}