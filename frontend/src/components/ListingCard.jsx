// src/components/ListingCard.jsx
//
// WHY THIS FILE EXISTS:
// One listing = one card. This is a "dumb" presentational component — it only
// receives data via props and renders it. This separation means you can reuse
// this exact card on a supplier's "my listings" page later without rewriting it.

function timeAgo(dateString) {
  const diffMs = Date.now() - new Date(dateString).getTime();
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHrs < 1) return "Updated just now";
  if (diffHrs < 24) return `Updated ${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  return `Updated ${diffDays}d ago`;
}

export default function ListingCard({ listing, onOrderClick }) {
  const isOutOfStock = listing.quantityAvailable === 0;

  return (
    <div className="bg-cream border border-tan rounded-xl p-4 shadow-sm flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sage font-semibold text-lg">
            {listing.supplierName}
          </h3>
          <p className="text-sm text-sage/70">{listing.area}</p>
        </div>
        <span className="text-xs text-sage-light bg-sage/10 px-2 py-1 rounded-full">
          {timeAgo(listing.updatedAt)}
        </span>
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

      <button
        onClick={() => onOrderClick(listing)}
        disabled={isOutOfStock}
        className={`mt-3 w-full py-2 rounded-lg font-medium transition-colors ${
          isOutOfStock
            ? "bg-tan text-sage/50 cursor-not-allowed"
            : "bg-sage text-cream hover:bg-sage-light"
        }`}
      >
        {isOutOfStock ? "Unavailable" : "Order now"}
      </button>
    </div>
  );
}