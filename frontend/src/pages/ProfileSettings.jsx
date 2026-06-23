// src/pages/ProfileSettings.jsx
//
// WHY THIS FILE EXISTS:
// Lets a logged-in user view and update their profile details. Currently
// updates localStorage/context only — wiring to a real PATCH /api/users/me
// backend route is a reasonable next step once this UI is confirmed working.

import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function ProfileSettings() {
  const { user, login } = useAuth(); // reuse login() to overwrite stored user data
  const [form, setForm] = useState({
    name: user?.name || "",
    area: user?.location?.area || "",
    city: user?.location?.city || "",
  });
  const [saved, setSaved] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  }

  function handleSave(e) {
    e.preventDefault();
    // NOTE: this only updates local/context state for now — no backend
    // call yet. Wire this to a real PATCH /api/users/me route when ready.
    const updatedUser = {
      ...user,
      name: form.name,
      location: { area: form.area, city: form.city },
    };
    login(updatedUser);
    setSaved(true);
  }

  return (
    <div className="px-6 py-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-sage mb-6">Profile & settings</h1>

      <form onSubmit={handleSave} className="flex flex-col gap-3">
        <div>
          <label className="text-sm text-sage/70 mb-1 block">Full name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-tan bg-white text-sage"
          />
        </div>

        <div>
          <label className="text-sm text-sage/70 mb-1 block">Phone number</label>
          <input
            type="text"
            value={user?.phone || ""}
            disabled
            className="w-full px-3 py-2 rounded-lg border border-tan bg-tan/30 text-sage/60"
          />
          <p className="text-xs text-sage/50 mt-1">Phone number can't be changed</p>
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <label className="text-sm text-sage/70 mb-1 block">Area</label>
            <input
              type="text"
              value={form.area}
              onChange={(e) => updateField("area", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-tan bg-white text-sage"
            />
          </div>
          <div className="flex-1">
            <label className="text-sm text-sage/70 mb-1 block">City</label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => updateField("city", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-tan bg-white text-sage"
            />
          </div>
        </div>

        <div>
          <label className="text-sm text-sage/70 mb-1 block">Role</label>
          <input
            type="text"
            value={user?.role || ""}
            disabled
            className="w-full px-3 py-2 rounded-lg border border-tan bg-tan/30 text-sage/60 capitalize"
          />
        </div>

        {saved && (
          <p className="text-sm text-sage bg-sage-light/30 rounded-lg px-3 py-2">
            Profile updated.
          </p>
        )}

        <button
          type="submit"
          className="mt-2 py-2 rounded-lg bg-sage text-cream font-medium hover:bg-sage-light"
        >
          Save changes
        </button>
      </form>
    </div>
  );
}