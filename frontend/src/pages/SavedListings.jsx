// src/pages/SavedListings.jsx
//
// WHY THIS FILE EXISTS:
// Shows listings the vendor has bookmarked. For now, "saved" lives in
// localStorage (no backend model for it yet) — simple, works offline,
// and is reasonable scope for a hackathon feature that's secondary to
// the core price-transparency flow. Could move to a real backend
// collection later if there's time.

import { useState, useEffect } from "react";
import ListingCard from "../components/ListingCard";

const STORAGE_KEY = "streetsmart_saved_listings";

export function getSavedListings() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function toggleSavedListing(listing) {
  const saved = getSavedListings();
  const exists = saved.some((l) => l._id === listing._id);
  const updated = exists
    ? saved.filter((l) => l._id !== listing._id)
    : [...saved, listing];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export default function SavedListings() {
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    setSaved(getSavedListings());
  }, []);

  function handleRemove(listing) {
    const updated = toggleSavedListing(listing);
    setSaved(updated);
  }

  return (
    <div className="px-6 py-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-sage mb-6">Saved listings</h1>

      {saved.length === 0 ? (
        <p className="text-sage/70 text-center mt-12">
          Nothing saved yet. Tap the star on a listing in Search to save it here.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {saved.map((listing) => (
            <div key={listing._id} className="relative">
              <ListingCard listing={listing} onOrderClick={() => {}} />
              <button
                onClick={() => handleRemove(listing)}
                className="absolute top-4 right-4 text-sage-light text-sm underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}