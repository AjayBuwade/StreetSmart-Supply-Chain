import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";
import ProductSearchTable from "../../components/vendor/ProductSearchTable";
import { useAppData } from "../../hooks/useAppData";

const CATEGORY_FILTERS = [
  "All",
  "Vegetables",
  "Grains",
  "Pulses",
  "Edible Oil",
  "Spices",
  "Essentials",
];

const SORT_OPTIONS = [
  { value: "relevance", label: "Best Match" },
  { value: "price-asc", label: "Lowest Price" },
  { value: "stock-desc", label: "Highest Stock" },
  { value: "recent", label: "Recently Updated" },
];

function Search() {
  const { products, suppliers, getSupplierById } = useAppData();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("relevance");

  useEffect(() => {
    if (searchParams.get("q")) {
      const next = new URLSearchParams(searchParams);
      next.delete("q");
      setSearchParams(next, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rows = useMemo(() => {
    let filtered = products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sort === "price-asc") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sort === "stock-desc") {
      filtered = [...filtered].sort((a, b) => b.stock - a.stock);
    } else if (sort === "recent") {
      filtered = [...filtered].sort(
        (a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated)
      );
    }

    return filtered.map((product) => ({
      product,
      supplier: getSupplierById(product.supplierId),
    }));
  }, [products, search, category, sort, getSupplierById]);

  function handleOrderNow(product) {
    navigate(`/vendor/place-order?productId=${product.id}`);
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-ink">Search Products</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Browse {products.length} products from {suppliers.length} suppliers across the marketplace.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-sm">
          <SearchIcon
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name..."
            className="w-full rounded-[8px] border border-tan bg-white py-2 pl-9 pr-3 text-sm focus:border-sage focus:outline-none"
          />
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-[8px] border border-tan bg-white px-3 py-2 text-sm text-ink-soft focus:border-sage focus:outline-none"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              Sort: {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CATEGORY_FILTERS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              category === c
                ? "bg-sage text-white"
                : "border border-tan bg-white text-ink-soft hover:bg-tan-light"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ProductSearchTable rows={rows} onOrderNow={handleOrderNow} />
    </div>
  );
}

export default Search;
