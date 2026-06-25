import { Link } from "react-router-dom";
import { Bookmark } from "lucide-react";
import SupplierCard from "../../components/vendor/SupplierCard";
import { useAppData } from "../../hooks/useAppData";

function SavedSuppliers() {
  const { suppliers, savedSupplierIds, toggleSavedSupplier } = useAppData();

  const savedSuppliers = suppliers.filter((s) => savedSupplierIds.includes(s.id));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-ink">Saved Suppliers</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Your shortlist of trusted suppliers for quick reordering.
        </p>
      </div>

      {savedSuppliers.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {savedSuppliers.map((supplier) => (
            <SupplierCard
              key={supplier.id}
              supplier={supplier}
              saved
              onToggleSave={toggleSavedSupplier}
            />
          ))}
        </div>
      ) : (
        <div className="panel flex flex-col items-center justify-center px-6 py-16 text-center">
          <Bookmark size={22} className="mb-3 text-ink-muted" />
          <p className="text-sm font-medium text-ink">You haven't saved any suppliers yet</p>
          <p className="mt-1 text-sm text-ink-muted">
            Browse the marketplace and save the suppliers you order from most.
          </p>
          <Link to="/vendor/suppliers" className="btn-primary mt-4 px-4 py-2 text-sm">
            Browse Suppliers
          </Link>
        </div>
      )}
    </div>
  );
}

export default SavedSuppliers;
