import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import ProductTable from "../../components/supplier/ProductTable";
import { useAppData } from "../../hooks/useAppData";

function PriceUpdates() {
  const { supplierProducts, updatePrice } = useAppData();
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return supplierProducts.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [supplierProducts, search]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-ink">Price Updates</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Click any price below to update it instantly — no page changes needed.
        </p>
      </div>

      <div className="relative w-full max-w-xs">
        <Search
          size={15}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-[8px] border border-tan bg-white py-2 pl-9 pr-3 text-sm focus:border-sage focus:outline-none"
        />
      </div>

      <ProductTable
        products={filteredProducts}
        onUpdatePrice={updatePrice}
        highlightPrice
        showActions={false}
      />
    </div>
  );
}

export default PriceUpdates;
