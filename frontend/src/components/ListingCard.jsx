
import { useState } from "react";

function timeAgo(dateString) {
  const diffMs = Date.now() - new Date(dateString).getTime();
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHrs < 1) return "Updated just now";
  if (diffHrs < 24) return `Updated ${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  return `Updated ${diffDays}d ago`;
}

export default function ListingCard({ listing, onOrderClick, onSaveClick }) {
  const [isOrdering, setIsOrdering] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const isOutOfStock = listing.quantityAvailable === 0;
  const totalPrice = (quantity * listing.pricePerUnit).toFixed(2);

  async function handleConfirm() {
    setSubmitting(true);
    try {
      await onOrderClick(listing, quantity);
      setIsOrdering(false);
      setQuantity(1);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-cream border border-tan rounded-xl p-4 shadow-sm flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sage font-semibold text-lg">
            {listing.supplierName}
          </h3>
          <p className="text-sm text-sage/70">{listing.area}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-sage-light bg-sage/10 px-2 py-1 rounded-full">
            {timeAgo(listing.updatedAt)}
          </span>
          {onSaveClick && (
            <button
              onClick={() => onSaveClick(listing)}
              className="text-sage-light hover:text-sage text-lg"
              aria-label="Save listing"
            >
              ☆
            </button>
          )}
        </div>
      </div>

      <div className="flex items-end justify-between mt-2">
        <div>
          <span className="text-2xl font-bold text-sage">
            ₹{listing.pricePerUnit}
          </span>
          <span className="text-sm text-sage/70"> / {listing.unit}</span>
        </div>
        <span className="text-sm text-sage/70">
          {isOutOfStock
            ? "Out of stock"
            : `${listing.quantityAvailable} ${listing.unit} available`}
        </span>
      </div>

      {isOrdering ? (
        <div className="mt-3 bg-tan/30 border border-tan rounded-lg p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-sm text-sage font-medium">
              Quantity ({listing.unit})
            </label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg bg-sage text-cream font-bold"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                max={listing.quantityAvailable}
                value={quantity}
                onChange={(e) =>
                  setQuantity(
                    Math.min(
                      listing.quantityAvailable,
                      Math.max(1, Number(e.target.value))
                    )
                  )
                }
                className="w-14 text-center px-2 py-1 rounded-lg border border-tan bg-white text-sage"
              />
              <button
                onClick={() =>
                  setQuantity((q) => Math.min(listing.quantityAvailable, q + 1))
                }
                className="w-8 h-8 rounded-lg bg-sage text-cream font-bold"
              >
                +
              </button>
            </div>
          </div>

          <p className="text-sm text-sage/70">
            Total: <span className="font-semibold text-sage">₹{totalPrice}</span>
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => setIsOrdering(false)}
              className="flex-1 py-2 rounded-lg border border-tan text-sage text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={submitting}
              className="flex-1 py-2 rounded-lg bg-sage text-cream text-sm font-medium hover:bg-sage-light disabled:opacity-60"
            >
              {submitting ? "Placing..." : "Confirm order"}
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOrdering(true)}
          disabled={isOutOfStock}
          className={`mt-3 w-full py-2 rounded-lg font-medium transition-colors ${
            isOutOfStock
              ? "bg-tan text-sage/50 cursor-not-allowed"
              : "bg-sage text-cream hover:bg-sage-light"
          }`}
        >
          {isOutOfStock ? "Unavailable" : "Order now"}
        </button>
      )}
    </div>
  );
}