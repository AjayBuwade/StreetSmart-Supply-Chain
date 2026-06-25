import { useState } from "react";
import Toggle from "../../components/shared/Toggle";
import { useAppData } from "../../hooks/useAppData";

const PROFILE_FIELDS = [
  { key: "contact", label: "Vendor Name", type: "text", span: 1 },
  { key: "companyName", label: "Business Name", type: "text", span: 1 },
  { key: "phone", label: "Phone Number", type: "tel", span: 1 },
  { key: "email", label: "Email Address", type: "email", span: 1 },
  { key: "address", label: "Delivery Address", type: "text", span: 2 },
];

function validateProfile(form) {
  const errors = {};
  if (!form.contact.trim()) errors.contact = "Vendor name is required.";
  if (!form.companyName.trim()) errors.companyName = "Business name is required.";
  if (!form.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!form.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.address.trim()) errors.address = "Delivery address is required.";
  return errors;
}

function Settings() {
  const { vendorProfile, updateVendorProfile } = useAppData();

  const [form, setForm] = useState({
    contact: vendorProfile.contact,
    companyName: vendorProfile.companyName,
    phone: vendorProfile.phone,
    email: vendorProfile.email,
    address: vendorProfile.address,
  });
  const [errors, setErrors] = useState({});

  const [prefs, setPrefs] = useState({
    orderUpdates: true,
    priceDrops: true,
    newSuppliers: false,
    promotions: false,
  });

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSave(e) {
    e.preventDefault();
    const nextErrors = validateProfile(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    updateVendorProfile({
      contact: form.contact.trim(),
      companyName: form.companyName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-ink">Settings</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Manage your account details and notification preferences.
        </p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 gap-6 lg:grid-cols-3" noValidate>
        <div className="panel p-5 lg:col-span-2">
          <h2 className="mb-4 text-sm font-semibold text-ink">Account Details</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROFILE_FIELDS.map(({ key, label, type, span }) => (
              <div key={key} className={span === 2 ? "sm:col-span-2" : ""}>
                <label className="mb-1 block text-xs font-medium text-ink-soft">
                  {label}
                </label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                  aria-invalid={Boolean(errors[key])}
                  className={`w-full rounded-[8px] border px-3 py-2 text-sm focus:outline-none ${
                    errors[key]
                      ? "border-status-red focus:border-status-red"
                      : "border-tan focus:border-sage"
                  }`}
                />
                {errors[key] && (
                  <p className="mt-1 text-xs text-status-red">{errors[key]}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-5">
          <h2 className="mb-1 text-sm font-semibold text-ink">Notifications</h2>
          <p className="mb-1 text-xs text-ink-muted">
            Choose what you want to be alerted about.
          </p>
          <div className="divide-y divide-tan">
            <Toggle
              label="Order Updates"
              description="Status changes on your orders"
              checked={prefs.orderUpdates}
              onChange={(v) => setPrefs((p) => ({ ...p, orderUpdates: v }))}
            />
            <Toggle
              label="Price Drops"
              description="Saved suppliers lower a price"
              checked={prefs.priceDrops}
              onChange={(v) => setPrefs((p) => ({ ...p, priceDrops: v }))}
            />
            <Toggle
              label="New Suppliers"
              description="New sellers join your categories"
              checked={prefs.newSuppliers}
              onChange={(v) => setPrefs((p) => ({ ...p, newSuppliers: v }))}
            />
            <Toggle
              label="Promotions"
              description="Occasional marketplace offers"
              checked={prefs.promotions}
              onChange={(v) => setPrefs((p) => ({ ...p, promotions: v }))}
            />
          </div>
        </div>

        <div className="lg:col-span-3">
          <button type="submit" className="btn-primary px-5 py-2.5 text-sm">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
