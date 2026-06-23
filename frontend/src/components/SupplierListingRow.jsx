

import { useState } from "react";

function timeAgo(dateString) {
  const diffMs = Date.now() - new Date(dateString).getTime();
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHrs < 1) return "Updated just now";
  if (diffHrs < 24) return `Updated ${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  return `Updated ${diffDays}d ago`;
}

export default function SupplierListingRow({ listing, onPriceUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftPrice, setDraftPrice] = useState(listing.pricePerUnit);

  const isStale =
    Date.now() - new Date(listing.updatedAt).getTime() > 1000 * 60 * 60 * 24;

  function handleSave() {
    onPriceUpdate(listing._id, Number(draftPrice));
    setIsEditing(false);
  }

  return (
    <div
      className={`bg-cream border rounded-xl p-4 flex items-center justify-between gap-4 ${
        isStale ? "border-sage-light" : "border-tan"
      }`}
    >
      <div>
        <h3 className="text-sage font-semibold">{listing.itemName}</h3>
        <p className="text-sm text-sage/70">
          {listing.quantityAvailable} {listing.unit} available · {listing.area}
        </p>
        <p
          className={`text-xs mt-1 ${
            isStale ? "text-sage-light font-medium" : "text-sage/50"
          }`}
        >
          {timeAgo(listing.updatedAt)}
          {isStale && " — consider refreshing your price"}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {isEditing ? (
          <>
            <input
              type="number"
              value={draftPrice}
              onChange={(e) => setDraftPrice(e.target.value)}
              className="w-20 px-2 py-1 rounded-lg border border-tan bg-white text-sage text-right"
              autoFocus
            />
            <button
              onClick={handleSave}
              className="px-3 py-1.5 rounded-lg bg-sage text-cream text-sm font-medium hover:bg-sage-light"
            >
              Save
            </button>
          </>
        ) : (
          <button onClick={() => setIsEditing(true)} className="text-right">
            <span className="text-xl font-bold text-sage">
              ₹{listing.pricePerUnit}
            </span>
            <span className="text-sm text-sage/70"> / {listing.unit}</span>
          </button>
        )}

        <button
          onClick={() => onDelete(listing._id)}
          className="text-sage/40 hover:text-sage text-sm px-2"
          aria-label="Remove listing"
        >
          ✕
        </button>
      </div>
    </div>
  );
}