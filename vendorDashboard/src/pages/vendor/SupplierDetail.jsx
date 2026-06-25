import { useNavigate, useParams, Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Star,
  Truck,
  BadgeCheck,
  Bookmark,
  BookmarkCheck,
  ShoppingCart,
  ArrowLeft,
} from "lucide-react";
import ProductSearchTable from "../../components/vendor/ProductSearchTable";
import { useAppData } from "../../hooks/useAppData";

function SupplierDetail() {
  const { supplierId } = useParams();
  const navigate = useNavigate();
  const { products, getSupplierById, savedSupplierIds, toggleSavedSupplier } = useAppData();

  const supplier = getSupplierById(supplierId);
  const supplierProducts = products.filter((p) => p.supplierId === supplierId);
  const saved = savedSupplierIds.includes(supplierId);

  if (!supplier) {
    return (
      <div className="panel flex flex-col items-center justify-center px-6 py-16 text-center">
        <p className="text-sm font-medium text-ink">Supplier not found</p>
        <Link to="/vendor/suppliers" className="mt-2 text-sm text-sage-dark hover:underline">
          Back to Suppliers
        </Link>
      </div>
    );
  }

  function handleOrderNow(product) {
    navigate(`/vendor/place-order?productId=${product.id}`);
  }

  function handlePlaceOrderClick() {
    if (supplierProducts.length > 0) {
      navigate(`/vendor/place-order?supplierId=${supplier.id}`);
    }
  }

  return (
    <div className="space-y-5">
      <Link
        to="/vendor/suppliers"
        className="flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
      >
        <ArrowLeft size={15} />
        Back to Suppliers
      </Link>

      <div className="panel p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-ink">{supplier.name}</h1>
              {supplier.gstVerified && (
                <span className="flex items-center gap-1 rounded-full bg-status-green-bg px-2.5 py-1 text-xs font-medium text-status-green">
                  <BadgeCheck size={13} />
                  GST Verified
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-ink-muted">Contact: {supplier.contact}</p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => toggleSavedSupplier(supplier.id)}
              className={`flex items-center gap-1.5 rounded-[8px] border px-4 py-2 text-sm font-medium transition-colors ${
                saved
                  ? "border-sage bg-sage-light/20 text-sage-dark"
                  : "border-tan text-ink-soft hover:bg-tan-light"
              }`}
            >
              {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
              {saved ? "Saved" : "Save Supplier"}
            </button>
            <button
              type="button"
              onClick={handlePlaceOrderClick}
              className="btn-primary flex items-center gap-1.5 px-4 py-2 text-sm"
            >
              <ShoppingCart size={15} />
              Place Order
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 rounded-[8px] bg-cream/70 p-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-ink-muted">Location</p>
            <p className="mt-0.5 flex items-center gap-1 text-sm font-medium text-ink">
              <MapPin size={13} />
              {supplier.location}
            </p>
          </div>
          <div>
            <p className="text-xs text-ink-muted">Distance</p>
            <p className="mt-0.5 text-sm font-medium text-ink">{supplier.distanceKm} km away</p>
          </div>
          <div>
            <p className="text-xs text-ink-muted">Rating</p>
            <p className="mt-0.5 flex items-center gap-1 text-sm font-medium text-ink">
              <Star size={13} className="fill-current text-status-amber" />
              {supplier.rating} / 5
            </p>
          </div>
          <div>
            <p className="text-xs text-ink-muted">Delivery</p>
            <p className="mt-0.5 flex items-center gap-1 text-sm font-medium text-ink">
              <Truck size={13} className={supplier.deliveryAvailable ? "text-status-green" : "text-ink-muted"} />
              {supplier.deliveryAvailable ? "Delivery Available" : "Pickup Only"}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-ink-soft">
          <span className="flex items-center gap-1.5">
            <Phone size={14} />
            {supplier.phone}
          </span>
          <span className="flex items-center gap-1.5">
            <Mail size={14} />
            {supplier.email}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {supplier.categories.map((c) => (
            <span
              key={c}
              className="rounded-full bg-tan-light px-2.5 py-1 text-xs font-medium text-ink-soft"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold text-ink">
          Products Offered ({supplierProducts.length})
        </h2>
        <ProductSearchTable
          rows={supplierProducts.map((product) => ({ product, supplier }))}
          onOrderNow={handleOrderNow}
          showSupplierColumn={false}
        />
      </div>
    </div>
  );
}

export default SupplierDetail;
