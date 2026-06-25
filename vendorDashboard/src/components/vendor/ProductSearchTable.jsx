import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import StatusBadge from "../shared/StatusBadge";
import { formatCurrency, formatDateTime, stockStatus } from "../../utils/format";

function ProductSearchTable({ rows, onOrderNow, showSupplierColumn = true }) {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-tan bg-cream/60 text-xs uppercase tracking-wide text-ink-muted">
              <th className="px-5 py-3 font-medium">Product</th>
              {showSupplierColumn && <th className="px-5 py-3 font-medium">Supplier</th>}
              <th className="px-5 py-3 font-medium">Price</th>
              <th className="px-5 py-3 font-medium">Available Stock</th>
              {showSupplierColumn && <th className="px-5 py-3 font-medium">Distance</th>}
              <th className="px-5 py-3 font-medium">Last Updated</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ product, supplier }) => {
              const status = stockStatus(product.stock, product.lowStockAt);
              return (
                <tr
                  key={product.id}
                  className="border-b border-tan last:border-0 hover:bg-cream/40"
                >
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-ink">{product.name}</p>
                    <span className="rounded-full bg-tan-light px-2 py-0.5 text-[11px] font-medium text-ink-soft">
                      {product.category}
                    </span>
                  </td>
                  {showSupplierColumn && (
                    <td className="px-5 py-3.5">
                      <Link
                        to={`/vendor/suppliers/${product.supplierId}`}
                        className="font-medium text-ink hover:text-sage-dark hover:underline"
                      >
                        {product.supplierName}
                      </Link>
                    </td>
                  )}
                  <td className="tnum px-5 py-3.5 font-medium text-ink">
                    {formatCurrency(product.price)}
                    <span className="text-ink-muted"> / {product.unit}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="tnum text-ink-soft">
                      {product.stock.toLocaleString("en-IN")} {product.unit}
                    </p>
                    <StatusBadge status={status} className="mt-1" />
                  </td>
                  {showSupplierColumn && (
                    <td className="tnum px-5 py-3.5 text-ink-soft">
                      {supplier ? `${supplier.distanceKm} km` : "—"}
                    </td>
                  )}
                  <td className="px-5 py-3.5 text-ink-soft">
                    {formatDateTime(product.lastUpdated)}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => onOrderNow(product)}
                        className="btn-primary flex items-center gap-1.5 px-3 py-1.5 text-xs"
                      >
                        <ShoppingCart size={13} />
                        Order Now
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={showSupplierColumn ? 7 : 5}
                  className="px-5 py-10 text-center text-ink-muted"
                >
                  No products match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductSearchTable;
