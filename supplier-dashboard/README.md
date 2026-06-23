# AgriSource — Supplier Dashboard

A professional Supplier Dashboard for a B2B raw-material marketplace, built for a hackathon. Designed to feel like a real business tool (IndiaMART / Udaan / Amazon Seller Central / ERP) rather than a flashy AI demo — dense tables, calm colors, and fast inline editing.

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4 (theme tokens defined in `src/index.css` via `@theme`)
- react-router-dom for page routing
- recharts for the two restrained charts on the Analytics page
- lucide-react for icons

## Project Structure

```
src/
  components/        Sidebar, Navbar, StatsCards, ProductTable, RecentOrders,
                      QuickActions, PriceAlerts, OrderCard, StatusBadge,
                      ProductFormModal, Toast, Layout
  pages/              Dashboard, Products, Orders, Analytics, Settings
  context/            SupplierDataContext — single source of truth for
                      products & orders so edits made on one page (e.g. a
                      price update) are reflected everywhere instantly
  hooks/              useSupplierData, useToast
  data/               mockData.js — sample catalog, orders, alerts, trends
  utils/              format.js — currency/date helpers
```

## Key Feature: Fast Price Update

On the **My Products** page, click any price to edit it inline — no dialogs,
no page changes. Press **Update** (or hit Enter) to confirm; a toast confirms
the change and the "Last Updated" timestamp refreshes immediately.

## Notes

- All data is mocked in `src/data/mockData.js`. Swap the functions in
  `SupplierDataContext.jsx` for real API calls when wiring up a backend.
- Timestamps are generated relative to the viewer's current time, so
  "Today" / "Yesterday" labels and "Today's Revenue" stay meaningful
  whenever the project is opened.
- The color palette (`sage`, `sage-light`, `tan`, `cream`) is defined once in
  `src/index.css` and used consistently across both this Supplier dashboard
  and the companion Vendor dashboard for a unified look.
