import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import SupplierCard from "../../components/vendor/SupplierCard";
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

function Suppliers() {
  const { suppliers, savedSupplierIds, toggleSavedSupplier } = useAppData();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return suppliers.filter((s) => {
      const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || s.categories.includes(category);
      return matchesSearch && matchesCategory;
    });
  }, [suppliers, search, category]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-ink">Suppliers</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Browse every supplier on the marketplace and compare what they offer.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-sm">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search suppliers..."
            className="w-full rounded-[8px] border border-tan bg-white py-2 pl-9 pr-3 text-sm focus:border-sage focus:outline-none"
          />
        </div>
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filtered.map((supplier) => (
          <SupplierCard
            key={supplier.id}
            supplier={supplier}
            saved={savedSupplierIds.includes(supplier.id)}
            onToggleSave={toggleSavedSupplier}
          />
        ))}

        {filtered.length === 0 && (
          <div className="panel col-span-full flex flex-col items-center justify-center px-6 py-16 text-center">
            <p className="text-sm font-medium text-ink">No suppliers match your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Suppliers;
