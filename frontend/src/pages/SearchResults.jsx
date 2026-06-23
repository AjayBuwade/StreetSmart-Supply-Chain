
import { useState, useEffect } from "react";
import { listingsAPI, ordersAPI } from "../services/api";
import ListingCard from "../components/ListingCard";
import { toggleSavedListing } from "./SavedListings";

export default function SearchResults() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchListings();
    }, 400);

    return () => clearTimeout(timeoutId); // cancel the pending call if the user keeps typing
  }, [searchTerm]);

  async function fetchListings() {
    setLoading(true);
    setError("");
    try {
      const params = searchTerm ? { item: searchTerm } : {};
      const data = await listingsAPI.search(params);
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

async function handleOrderClick(listing, quantity) {
    try {
      await ordersAPI.place({ listingId: listing._id, quantity });
      // Refresh search results so the quantityAvailable reflects the new order.
      await fetchListings();
    } catch (err) {
      alert(err.message); // simple for now — could be replaced with inline error UI later
      throw err; // re-throw so ListingCard's finally block still resets `submitting`
    }
  }

  function handleSaveClick(listing) {
    toggleSavedListing(listing);
  }

  return (
    <div className="px-6 py-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-sage mb-4">
        Find raw materials near you
      </h1>

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search item, e.g. Onion"
        className="w-full px-4 py-2 rounded-lg border border-tan bg-white text-sage focus:outline-none focus:ring-2 focus:ring-sage-light mb-6"
      />

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 mb-4">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-sage/70 text-center mt-12">Searching...</p>
      ) : results.length === 0 ? (
        <p className="text-sage/70 text-center mt-12">
          {searchTerm
            ? `No suppliers found for "${searchTerm}".`
            : "No listings yet — check back soon, or try a search."}
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {results.map((listing) => (
            <ListingCard
              key={listing._id}
              listing={{
                ...listing,
                supplierName: listing.supplierId?.name || "Supplier",
              }}
              onOrderClick={handleOrderClick}
              onSaveClick={handleSaveClick}
            />
          ))}
        </div>
      )}
    </div>
  );
}