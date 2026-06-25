import { useState } from "react";
import { Pencil, Trash2, Check, X } from "lucide-react";
import StatusBadge from "../shared/StatusBadge";
import { formatCurrency, formatDateTime, stockStatus } from "../../utils/format";

function PriceCell({ product, onUpdatePrice }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(product.price);

  function startEdit() {
    setValue(product.price);
    setEditing(true);
  }

  function cancel() {
    setEditing(false);
    setValue(product.price);
  }

  function confirm() {
    const newPrice = parseFloat(value);
    if (!Number.isFinite(newPrice) || newPrice <= 0) return;
    if (newPrice !== product.price) {
      onUpdatePrice(product.id, newPrice);
    }
    setEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") confirm();
    if (e.key === "Escape") cancel();
  }

  if (!editing) {
    return (
      <button
        type="button"
        onClick={startEdit}
        className="tnum group flex items-center gap-1.5 rounded-[6px] px-1.5 py-1 -ml-1.5 text-left font-medium text-ink hover:bg-cream"
        title="Click to update price"
      >
        {formatCurrency(product.price)}
        <span className="text-ink-muted">/ {product.unit}</span>
        <Pencil
          size={12}
          className="text-ink-muted opacity-0 transition-opacity group-hover:opacity-100"
        />
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      <span className="text-ink-muted">₹</span>
      <input
        type="number"
        autoFocus
        min="0"
        step="0.5"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="tnum w-20 rounded-[6px] border border-sage px-2 py-1 text-sm focus:outline-none"
      />
      <button
        type="button"
        onClick={confirm}
        className="flex items-center gap-1 rounded-[6px] bg-sage px-2 py-1 text-xs font-medium text-white hover:bg-sage-dark"
      >
        <Check size={13} />
        Update
      </button>
      <button
        type="button"
        onClick={cancel}
        className="rounded-[6px] p-1 text-ink-muted hover:bg-tan-light"
        aria-label="Cancel"
      >
        <X size={14} />
      </button>
    </div>
  );
}

function ProductTable({
  products,
  onUpdatePrice,
  onEdit,
  onDelete,
  highlightPrice,
  showActions = true,
}) {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-tan bg-cream/60 text-xs uppercase tracking-wide text-ink-muted">
              <th className="px-5 py-3 font-medium">Product Name</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th
                className={`px-5 py-3 font-medium ${highlightPrice ? "text-sage-dark" : ""}`}
              >
                Price
              </th>
              <th className="px-5 py-3 font-medium">Available Stock</th>
              <th className="px-5 py-3 font-medium">Last Updated</th>
              {showActions && (
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const status = stockStatus(product.stock, product.lowStockAt);
              return (
                <tr
                  key={product.id}
                  className="border-b border-tan last:border-0 hover:bg-cream/40"
                >
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-ink">{product.name}</p>
                    <p className="text-xs text-ink-muted">{product.id}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-tan-light px-2.5 py-1 text-xs font-medium text-ink-soft">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <PriceCell product={product} onUpdatePrice={onUpdatePrice} />
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="tnum text-ink-soft">
                      {product.stock.toLocaleString("en-IN")} {product.unit}
                    </p>
                    <StatusBadge status={status} className="mt-1" />
                  </td>
                  <td className="px-5 py-3.5 text-ink-soft">
                    {formatDateTime(product.lastUpdated)}
                  </td>
                  {showActions && (
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEdit(product)}
                          className="flex items-center gap-1 rounded-[6px] border border-tan px-2.5 py-1.5 text-xs font-medium text-ink-soft hover:bg-tan-light"
                          title="Edit product"
                        >
                          <Pencil size={13} />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(product.id)}
                          className="flex items-center gap-1 rounded-[6px] border border-tan px-2.5 py-1.5 text-xs font-medium text-status-red hover:bg-status-red-bg"
                          title="Delete product"
                        >
                          <Trash2 size={13} />
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}

            {products.length === 0 && (
              <tr>
                <td
                  colSpan={showActions ? 6 : 5}
                  className="px-5 py-10 text-center text-ink-muted"
                >
                  No products match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductTable;
