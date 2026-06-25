# AgriSource — B2B Marketplace (Supplier + Vendor Portals)

A two-sided B2B marketplace for raw materials, built for a hackathon. One
React app, one shared in-memory dataset, two portals — Supplier and Vendor —
that read and write the same products and orders in real time. Designed to
feel like a real platform (IndiaMART / Udaan / Amazon Seller Central /ERP),
not an AI demo.

## Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL and pick a role on the login screen — no
password needed, it's a demo account per role. You can flip between
portals at any time using **Switch to Vendor / Switch to Supplier** at the
bottom of the sidebar, which is the fastest way to see the live sync in
action:

1. As Supplier, change a product's price (Price Updates) or add a new
   product.
2. Click **Switch to Vendor** in the sidebar.
3. Search for that product — the new price/listing is already there.
4. Place an order, switch back to Supplier, and watch it appear in
   Incoming Orders. Accept it and advance its status — switch back to
   Vendor and the order tracker updates instantly.

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4 (theme tokens in `src/index.css`)
- react-router-dom (nested routes, role-gated)
- recharts (Supplier Analytics only — Vendor Analytics intentionally
  avoids charts per the brief)
- lucide-react for icons

## Project Structure

```
src/
  components/
    shared/        Sidebar, Navbar, Layout, OrderCard, StatusBadge, Toast,
                    Toggle — used by both portals
    supplier/       ProductTable, ProductFormModal, PriceAlerts
    vendor/         SupplierCard, ProductSearchTable
    RequireRole.jsx Route guard — redirects to /login or to the signed-in
                    role's own dashboard
  pages/
    auth/Login.jsx
    supplier/       Dashboard, Products, PriceUpdates, Orders,
                    MarketTrends, Analytics, Settings
    vendor/         Dashboard, Search, Suppliers, SupplierDetail,
                    PlaceOrder, MyOrders, SavedSuppliers, Analytics, Settings
  context/
    context.js          Raw AppDataContext object (kept separate so the
                         provider file only exports a component)
    AppDataContext.jsx  THE single shared "database" — one products array,
                         one orders array, one set of suppliers — both
                         portals read/write the same state
    authContext.js / AuthProvider.jsx   Which portal the browser is signed
                         in as, persisted to localStorage
  hooks/
    useAppData.js, useAuth.js, useClickOutside.js, useDebounce.js,
    useToast.js
  data/
    mockData.js     Seed data: 4 suppliers, ~20 products, ~12 orders,
                     1 demo supplier user, 1 demo vendor user
  config/
    navigation.js   supplierNavItems / vendorNavItems for the sidebar
  utils/
    format.js       currency/date helpers + supplierStatusLabel (see below)
```

## How the shared data model works

There is **one** `AppDataProvider`, mounted once in `App.jsx` above all
routes. Both `/supplier/*` and `/vendor/*` pages call the same
`useAppData()` hook and read/write the same `products` and `orders` arrays
— there's no duplication or syncing logic needed because there's only ever
one copy of the data in memory. Each page just filters what it needs:

- Supplier pages see `supplierProducts` / `supplierOrders` (filtered to the
  signed-in supplier's own listings/orders).
- Vendor pages see the full `products` list (the whole marketplace) and
  `vendorOrders` (filtered to their own orders).

Order status is stored once, canonically, as `Placed → Confirmed → Packed →
Out for Delivery → Delivered` (or `Rejected`). The Supplier portal's
original wording ("Pending" / "Accepted") is preserved on-screen via
`supplierStatusLabel()` in `utils/format.js` — a display-only translation,
not a second status field — so the Supplier UI text didn't change even
though the canonical value now also serves the Vendor portal.

## Persistence

- **Role** (which portal you're signed into) — `localStorage`, via
  `AuthProvider`.
- **Supplier profile** and **Vendor profile** — each in their own
  `localStorage` key, via `AppDataContext`.
- **Products, orders, saved suppliers** — in-memory only for this demo
  (would move to a real API/database in production). They reset on a full
  page reload but persist across in-app navigation, including switching
  portals.

## Notes

- `RequireRole` redirects an unauthenticated visit to `/login`, and
  redirects a signed-in Supplier hitting a `/vendor/*` URL (or vice versa)
  to their own dashboard rather than logging them out.
- The navbar's live product search and notification panel are the same
  `Navbar` component for both portals — they just read different scopes of
  data depending on `role`.
