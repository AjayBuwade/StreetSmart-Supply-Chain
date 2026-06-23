import { useState } from "react";
import dummySupplierListings from "../data/dummySupplierListings";
import SupplierListingRow from "../components/SupplierListingRow";

const UNIT_OPTIONS = ["kg", "litre", "dozen", "packet"];

export default function SupplierDashboard() {
  const [listings, setListings] = useState(dummySupplierListings);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    itemName: "",
    pricePerUnit: "",
    unit: "kg",
    quantityAvailable: "",
    area: "Sarafa Bazaar, Indore",
  });

  function handlePriceUpdate(id, newPrice) {
    setListings((prev) =>
      prev.map((l) =>
        l._id === id
          ? { ...l, pricePerUnit: newPrice, updatedAt: new Date().toISOString() }
          : l
      )
    );
  }

  function handleDelete(id) {
    setListings((prev) => prev.filter((l) => l._id !== id));
  }

  function handleAddListing(e) {
    e.preventDefault();
    if (!form.itemName || !form.pricePerUnit || !form.quantityAvailable) return;

    const newListing = {
      _id: crypto.randomUUID(),
      itemName: form.itemName,
      pricePerUnit: Number(form.pricePerUnit),
      unit: form.unit,
      quantityAvailable: Number(form.quantityAvailable),
      area: form.area,
      updatedAt: new Date().toISOString(),
    };

    setListings((prev) => [newListing, ...prev]);
    setForm({ itemName: "", pricePerUnit: "", unit: "kg", quantityAvailable: "", area: form.area });
    setShowForm(false);
  }

  return (
    <div className="min-h-screen bg-cream px-4 py-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-sage">My listings</h1>
          <button
            onClick={() => setShowForm((s) => !s)}
            className="px-4 py-2 rounded-lg bg-sage text-cream font-medium hover:bg-sage-light"
          >
            {showForm ? "Cancel" : "+ Add listing"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleAddListing}
            className="bg-tan/40 border border-tan rounded-xl p-4 mb-6 flex flex-col gap-3"
          >
            <input
              type="text"
              placeholder="Item name, e.g. Onion"
              value={form.itemName}
              onChange={(e) => setForm({ ...form, itemName: e.target.value })}
              className="px-3 py-2 rounded-lg border border-tan bg-white text-sage"
              required
            />
            <div className="flex gap-3">
              <input
                type="number"
                placeholder="Price per unit"
                value={form.pricePerUnit}
                onChange={(e) => setForm({ ...form, pricePerUnit: e.target.value })}
                className="flex-1 px-3 py-2 rounded-lg border border-tan bg-white text-sage"
                required
              />
              <select
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="px-3 py-2 rounded-lg border border-tan bg-white text-sage"
              >
                {UNIT_OPTIONS.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
            <input
              type="number"
              placeholder="Quantity available"
              value={form.quantityAvailable}
              onChange={(e) => setForm({ ...form, quantityAvailable: e.target.value })}
              className="px-3 py-2 rounded-lg border border-tan bg-white text-sage"
              required
            />
            <button
              type="submit"
              className="py-2 rounded-lg bg-sage text-cream font-medium hover:bg-sage-light"
            >
              Save listing
            </button>
          </form>
        )}

        {listings.length === 0 ? (
          <p className="text-sage/70 text-center mt-12">
            You haven't listed anything yet. Add your first item above.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {listings.map((listing) => (
              <SupplierListingRow
                key={listing._id}
                listing={listing}
                onPriceUpdate={handlePriceUpdate}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}