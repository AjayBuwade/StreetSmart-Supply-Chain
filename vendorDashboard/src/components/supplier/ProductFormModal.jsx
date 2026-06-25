import { useState } from "react";
import { X } from "lucide-react";

const CATEGORIES = [
  "Vegetables",
  "Grains",
  "Pulses",
  "Edible Oil",
  "Spices",
  "Essentials",
];

// Full set of units supported across the catalog. Kept as a single source
// of truth so the dropdown can't drift from what the rest of the app
// understands.
const UNITS = ["kg", "g", "ton", "litre", "ml", "piece", "packet", "box", "bag"];

const EMPTY_FORM = {
  name: "",
  category: "Vegetables",
  price: "",
  unit: "", // left blank on purpose — unit selection is mandatory
  stock: "",
  lowStockAt: "",
};

function buildInitialForm(initialProduct) {
  if (!initialProduct) return EMPTY_FORM;
  return {
    name: initialProduct.name,
    category: initialProduct.category,
    price: initialProduct.price,
    unit: initialProduct.unit,
    stock: initialProduct.stock,
    lowStockAt: initialProduct.lowStockAt,
  };
}

function validate(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Product name is required.";
  }

  if (!form.unit) {
    errors.unit = "Please select a unit.";
  }

  if (form.price === "" || form.price === null) {
    errors.price = "Price is required.";
  } else if (!Number.isFinite(Number(form.price)) || Number(form.price) <= 0) {
    errors.price = "Enter a price greater than 0.";
  }

  if (form.stock === "" || form.stock === null) {
    errors.stock = "Available stock is required.";
  } else if (!Number.isFinite(Number(form.stock)) || Number(form.stock) < 0) {
    errors.stock = "Stock can't be negative.";
  }

  if (form.lowStockAt !== "" && Number(form.lowStockAt) < 0) {
    errors.lowStockAt = "Threshold can't be negative.";
  }

  return errors;
}

function ProductFormModal({ open, onClose, onSave, initialProduct }) {
  const [form, setForm] = useState(() => buildInitialForm(initialProduct));
  const [errors, setErrors] = useState({});

  if (!open) return null;

  const isEdit = Boolean(initialProduct);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      ...initialProduct,
      name: form.name.trim(),
      category: form.category,
      price: parseFloat(form.price),
      unit: form.unit,
      stock: parseInt(form.stock, 10),
      lowStockAt: form.lowStockAt ? parseInt(form.lowStockAt, 10) : 0,
    });
  }

  const inputClass = (field) =>
    `w-full rounded-[8px] border px-3 py-2 text-sm focus:outline-none ${
      errors[field]
        ? "border-status-red focus:border-status-red"
        : "border-tan focus:border-sage"
    }`;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/40 px-4">
      <div className="w-full max-w-md rounded-[10px] border border-tan bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-tan px-5 py-4">
          <h2 className="text-sm font-semibold text-ink">
            {isEdit ? "Edit Product" : "Add Product"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-[6px] p-1 text-ink-muted hover:bg-tan-light"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5" noValidate>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-soft">
              Product Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="e.g. Onion (Nasik Red)"
              className={inputClass("name")}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-status-red">{errors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => handleChange("category", e.target.value)}
                className={inputClass("category")}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">
                Unit
              </label>
              <select
                value={form.unit}
                onChange={(e) => handleChange("unit", e.target.value)}
                className={inputClass("unit")}
              >
                <option value="" disabled>
                  Select unit
                </option>
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
              {errors.unit && (
                <p className="mt-1 text-xs text-status-red">{errors.unit}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">
                Price (₹)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={form.price}
                onChange={(e) => handleChange("price", e.target.value)}
                className={`tnum ${inputClass("price")}`}
              />
              {errors.price && (
                <p className="mt-1 text-xs text-status-red">{errors.price}</p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">
                Available Stock
              </label>
              <input
                type="number"
                min="0"
                value={form.stock}
                onChange={(e) => handleChange("stock", e.target.value)}
                className={`tnum ${inputClass("stock")}`}
              />
              {errors.stock && (
                <p className="mt-1 text-xs text-status-red">{errors.stock}</p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-ink-soft">
              Low Stock Alert Threshold
            </label>
            <input
              type="number"
              min="0"
              value={form.lowStockAt}
              onChange={(e) => handleChange("lowStockAt", e.target.value)}
              placeholder="e.g. 500"
              className={`tnum ${inputClass("lowStockAt")}`}
            />
            {errors.lowStockAt && (
              <p className="mt-1 text-xs text-status-red">{errors.lowStockAt}</p>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary px-4 py-2 text-sm"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary px-4 py-2 text-sm">
              {isEdit ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductFormModal;
