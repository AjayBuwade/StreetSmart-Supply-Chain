// src/pages/AuthPage.jsx

import { useState } from "react";
import { authAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const { login } = useAuth();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: "",
    role: "vendor",
    area: "",
    city: "",
  });

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let result;
      if (mode === "register") {
        result = await authAPI.register({
          name: form.name,
          phone: form.phone,
          password: form.password,
          role: form.role,
          location: { area: form.area, city: form.city },
        });
      } else {
        result = await authAPI.login({
          phone: form.phone,
          password: form.password,
        });
      }
      login(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white border border-tan rounded-2xl p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-sage mb-1 text-center">
          StreetSmart
        </h1>
        <p className="text-sm text-sage/70 text-center mb-6">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {mode === "register" && (
            <>
              <input
                type="text"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                className="px-3 py-2 rounded-lg border border-tan bg-cream text-sage"
                required
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => updateField("role", "vendor")}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium border ${
                    form.role === "vendor"
                      ? "bg-sage text-cream border-sage"
                      : "bg-cream text-sage border-tan"
                  }`}
                >
                  I'm a Vendor
                </button>
                <button
                  type="button"
                  onClick={() => updateField("role", "supplier")}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium border ${
                    form.role === "supplier"
                      ? "bg-sage text-cream border-sage"
                      : "bg-cream text-sage border-tan"
                  }`}
                >
                  I'm a Supplier
                </button>
              </div>
            </>
          )}

          <input
            type="tel"
            placeholder="Phone number"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="px-3 py-2 rounded-lg border border-tan bg-cream text-sage"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => updateField("password", e.target.value)}
            className="px-3 py-2 rounded-lg border border-tan bg-cream text-sage"
            required
          />

          {mode === "register" && (
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Area, e.g. Sarafa Bazaar"
                value={form.area}
                onChange={(e) => updateField("area", e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-tan bg-cream text-sage"
                required
              />
              <input
                type="text"
                placeholder="City"
                value={form.city}
                onChange={(e) => updateField("city", e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-tan bg-cream text-sage"
                required
              />
            </div>
          )}

          {error && (
            <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 py-2 rounded-lg bg-sage text-cream font-medium hover:bg-sage-light disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "Log in"
              : "Create account"}
          </button>
        </form>

        <p className="text-sm text-sage/70 text-center mt-4">
          {mode === "login" ? (
            <>
              New here?{" "}
              <button
                onClick={() => setMode("register")}
                className="text-sage font-medium underline"
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setMode("login")}
                className="text-sage font-medium underline"
              >
                Log in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}