import { Link } from "react-router-dom";
import { MapPin, Star, Bookmark, BookmarkCheck, Phone, Truck } from "lucide-react";

function SupplierCard({ supplier, saved, onToggleSave }) {
  return (
    <div className="panel p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            to={`/vendor/suppliers/${supplier.id}`}
            className="text-base font-semibold text-ink hover:text-sage-dark hover:underline"
          >
            {supplier.name}
          </Link>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {supplier.location}
            </span>
            <span>{supplier.distanceKm} km away</span>
            <span className="flex items-center gap-1 text-status-amber">
              <Star size={12} className="fill-current" />
              {supplier.rating}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onToggleSave(supplier.id)}
          className={`flex shrink-0 items-center gap-1.5 rounded-[8px] border px-2.5 py-1.5 text-xs font-medium transition-colors ${
            saved
              ? "border-sage bg-sage-light/20 text-sage-dark"
              : "border-tan text-ink-soft hover:bg-tan-light"
          }`}
        >
          {saved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
          {saved ? "Saved" : "Save"}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {supplier.categories.map((c) => (
          <span
            key={c}
            className="rounded-full bg-tan-light px-2.5 py-1 text-xs font-medium text-ink-soft"
          >
            {c}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-tan pt-3">
        <div className="flex flex-wrap items-center gap-4 text-xs text-ink-muted">
          <span className="flex items-center gap-1">
            <Phone size={12} />
            {supplier.phone}
          </span>
          {supplier.deliveryAvailable && (
            <span className="flex items-center gap-1 text-status-green">
              <Truck size={12} />
              Delivery available
            </span>
          )}
        </div>
        <Link
          to={`/vendor/suppliers/${supplier.id}`}
          className="btn-secondary px-3 py-1.5 text-xs"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default SupplierCard;
