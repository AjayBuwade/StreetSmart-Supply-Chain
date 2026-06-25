import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import ProductTable from "../../components/supplier/ProductTable";
import ProductFormModal from "../../components/supplier/ProductFormModal";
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

function Products() {
  const { supplierProducts, updatePrice, addProduct, editProduct, deleteProduct } =
    useAppData();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(searchParams.get("action") === "add");
  const [editingProduct, setEditingProduct] = useState(null);

  // Consume one-time query params (from Quick Actions / navbar search) so the
  // URL doesn't keep replaying them on refresh or back-navigation.
  useEffect(() => {
    if (searchParams.get("q") || searchParams.get("action")) {
      const next = new URLSearchParams(searchParams);
      next.delete("q");
      next.delete("action");
      setSearchParams(next, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredProducts = useMemo(() => {
    return supplierProducts.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [supplierProducts, search, category]);

  function openAddModal() {
    setEditingProduct(null);
    setModalOpen(true);
  }

  function openEditModal(product) {
    setEditingProduct(product);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingProduct(null);
  }

  function handleSave(productData) {
    if (editingProduct) {
      const { id, ...updates } = productData;
      editProduct(id, updates);
    } else {
      addProduct(productData);
    }
    closeModal();
  }

  function handleDelete(id) {
    const product = supplierProducts.find((p) => p.id === id);
    if (window.confirm(`Delete "${product?.name}" from your catalog?`)) {
      deleteProduct(id);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink">My Products</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            {supplierProducts.length} products in your catalog
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="btn-primary flex items-center gap-2 px-4 py-2.5 text-sm"
        >
          <Plus size={16} />
          Add Product
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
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
      </div>

      <ProductTable
        products={filteredProducts}
        onUpdatePrice={updatePrice}
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      <ProductFormModal
        key={editingProduct?.id ?? "add"}
        open={modalOpen}
        onClose={closeModal}
        onSave={handleSave}
        initialProduct={editingProduct}
      />
    </div>
  );
}

export default Products;
