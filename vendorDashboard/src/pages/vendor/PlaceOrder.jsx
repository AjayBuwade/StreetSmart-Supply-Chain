import { useMemo, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { useAppData } from "../../hooks/useAppData";
import { formatCurrency } from "../../utils/format";

function PlaceOrder() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { products, vendorProfile, placeOrder } = useAppData();

  const supplierIdParam = searchParams.get("supplierId");
  const productIdParam = searchParams.get("productId");

  const availableProducts = useMemo(() => {
    return supplierIdParam
      ? products.filter((p) => p.supplierId === supplierIdParam)
      : products;
  }, [products, supplierIdParam]);

  const initialProductId =
    productIdParam && products.some((p) => p.id === productIdParam)
      ? productIdParam
      : availableProducts[0]?.id ?? "";

  const [productId, setProductId] = useState(initialProductId);
  const [quantity, setQuantity] = useState(50);
  const [deliveryType, setDeliveryType] = useState("Delivery");
  const [address, setAddress] = useState(vendorProfile.address);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const selectedProduct = products.find((p) => p.id === productId) || null;
  const totalAmount = selectedProduct ? selectedProduct.price * Number(quantity || 0) : 0;

  function handleSubmit(e) {
    e.preventDefault();
    if (!selectedProduct) {
      setError("Please select a product.");
      return;
    }
    if (!quantity || Number(quantity) <= 0) {
      setError("Enter a quantity greater than 0.");
      return;
    }
    if (deliveryType === "Delivery" && !address.trim()) {
      setError("Enter a delivery address.");
      return;
    }

    placeOrder({
      productId: selectedProduct.id,
      quantity: Number(quantity),
      deliveryType,
      deliveryPreference:
        deliveryType === "Delivery" ? "Standard delivery" : "Pickup at supplier location",
      notes,
    });
    navigate("/vendor/orders");
  }

  if (availableProducts.length === 0) {
    return (
      <div className="panel flex flex-col items-center justify-center px-6 py-16 text-center">
        <p className="text-sm font-medium text-ink">No products available to order</p>
        <Link to="/vendor/search" className="mt-2 text-sm text-sage-dark hover:underline">
          Browse the marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Link
        to="/vendor/search"
        className="flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
      >
        <ArrowLeft size={15} />
        Back to Search
      </Link>

      <div>
        <h1 className="text-xl font-semibold text-ink">Place Order</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Review the details below and confirm your order.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="panel space-y-4 p-5 lg:col-span-2" noValidate>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-soft">Product</label>
            <select
              value={productId}
              onChange={(e) => {
                setProductId(e.target.value);
                setError("");
              }}
              className="w-full rounded-[8px] border border-tan px-3 py-2 text-sm focus:border-sage focus:outline-none"
            >
              {availableProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.supplierName} ({formatCurrency(p.price)}/{p.unit})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setError("");
                }}
                className="tnum w-full rounded-[8px] border border-tan px-3 py-2 text-sm focus:border-sage focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">Unit</label>
              <input
                type="text"
                disabled
                value={selectedProduct?.unit ?? ""}
                className="w-full rounded-[8px] border border-tan bg-cream/60 px-3 py-2 text-sm text-ink-muted"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-ink-soft">
              Delivery or Pickup
            </label>
            <div className="flex gap-2">
              {["Delivery", "Pickup"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDeliveryType(opt)}
                  className={`flex-1 rounded-[8px] border px-3 py-2 text-sm font-medium transition-colors ${
                    deliveryType === opt
                      ? "border-sage bg-sage-light/20 text-sage-dark"
                      : "border-tan text-ink-soft hover:bg-tan-light"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {deliveryType === "Delivery" && (
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">
                Delivery Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setError("");
                }}
                className="w-full rounded-[8px] border border-tan px-3 py-2 text-sm focus:border-sage focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-ink-soft">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="e.g. Please pack in 25kg sacks"
              className="w-full resize-none rounded-[8px] border border-tan px-3 py-2 text-sm focus:border-sage focus:outline-none"
            />
          </div>

          {error && <p className="text-xs text-status-red">{error}</p>}

          <button type="submit" className="btn-primary flex items-center gap-2 px-4 py-2.5 text-sm">
            <ShoppingCart size={16} />
            Place Order
          </button>
        </form>

        <div className="panel p-5">
          <h2 className="mb-4 text-sm font-semibold text-ink">Order Summary</h2>
          {selectedProduct ? (
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-muted">Product</span>
                <span className="font-medium text-ink">{selectedProduct.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Supplier</span>
                <span className="font-medium text-ink">{selectedProduct.supplierName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Quantity</span>
                <span className="tnum font-medium text-ink">
                  {quantity || 0} {selectedProduct.unit}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Price</span>
                <span className="tnum font-medium text-ink">
                  {formatCurrency(selectedProduct.price)} / {selectedProduct.unit}
                </span>
              </div>
              <div className="flex justify-between border-t border-tan pt-3">
                <span className="font-semibold text-ink">Total Amount</span>
                <span className="tnum text-base font-semibold text-ink">
                  {formatCurrency(totalAmount)}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-ink-muted">Select a product to see the summary.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default PlaceOrder;
