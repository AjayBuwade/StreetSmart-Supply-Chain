# StreetSmart Supply Chain

A full-stack B2B marketplace connecting street food vendors with raw material suppliers in India. Vendors can discover suppliers, compare live prices, and place orders — all in one platform.

## 🧩 The Problem

Street food vendors in India — chai stalls, chaat carts, dhabas — source raw materials (onions, oil, flour, spices) from local suppliers with **zero price transparency**. They overpay because:

- No reference point for fair market prices today
- No way to compare multiple suppliers at once
- No order history to track spending patterns

**StreetSmart** solves this by giving vendors a live price comparison board and a direct ordering channel to verified suppliers.

---

## ✨ Features

### Vendor Side
- 🔍 **Live product search** — search by item name, filter by category, sort by price
- 📊 **Price comparison** — see all suppliers offering an item with live prices
- 🛒 **Inline order placement** — quantity picker with real-time total calculation
- 📦 **Order tracking** — track orders from Placed → Confirmed → Packed → Delivered
- ⭐ **Saved suppliers** — bookmark trusted suppliers for quick reordering
- 📈 **Analytics** — monthly spending, top purchased products, order history
- 👤 **Profile settings** — update name and delivery address

### Supplier Side
- 📋 **Product catalog** — add, edit, delete listings with category and stock management
- 💰 **Price updates** — inline price editing, one click to update
- 📥 **Incoming orders** — accept or reject orders from vendors
- 📊 **Analytics** — revenue trends, category breakdown, order statistics
- 🏪 **Market trends** — demand shifts across product categories
- ⚙️ **Settings** — manage business profile and notification preferences

### Platform
- 🔐 **JWT Authentication** — secure login with role-based access (vendor/supplier)
- 🏗️ **Two-sided marketplace** — completely separate vendor and supplier experiences
- 📱 **Responsive design** — works on mobile and desktop

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS v4 |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT (JSON Web Tokens) |
| Charts | Recharts |
| Icons | Lucide React |
| Hosting (Frontend) | Vercel |
| Hosting (Backend) | Render |

---

## 🗂️ Project Structure

StreetSmart Supply Chain/
├── frontend/ # React + Vite app (vendor + supplier UI)
│ └── src/
│ ├── components/
│ │ ├── shared/ # Layout, Navbar, Sidebar, shared UI
│ │ ├── supplier/ # Supplier-specific components
│ │ └── vendor/ # Vendor-specific components
│ ├── context/ # AuthContext, SupplierContext, AppDataContext
│ ├── hooks/ # Custom React hooks
│ ├── pages/
│ │ ├── supplier/ # Supplier dashboard pages
│ │ └── vendor/ # Vendor dashboard pages
│ ├── services/ # API service layer (api.js)
│ └── utils/ # Formatters and helpers
└── backend/ # Node.js + Express API
└── src/
├── config/ # MongoDB connection
├── controllers/ # Route logic (auth, listings, orders, users)
├── middleware/ # JWT auth middleware
├── models/ # Mongoose schemas (User, Listing, Order)
└── routes/ # Express route definitions

---

## ⚙️ API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register as vendor or supplier |
| POST | `/api/auth/login` | Login and receive JWT token |

### Listings
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/listings` | Search listings (public) |
| GET | `/api/listings/mine` | Get supplier's own listings |
| GET | `/api/listings/price-history` | Get price history for chart |
| POST | `/api/listings` | Create a new listing |
| PATCH | `/api/listings/:id` | Update listing price/stock |
| DELETE | `/api/listings/:id` | Delete a listing |

### Orders
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Place an order |
| GET | `/api/orders/mine` | Get orders (vendor or supplier) |
| PATCH | `/api/orders/:id/status` | Update order status |

### Users
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users/me` | Get logged-in user profile |
| PATCH | `/api/users/me` | Update profile |

---

## 🚀 Running Locally

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Git

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/streetsmart
JWT_SECRET=your_jwt_secret_here
PORT=5000

Start the backend:
```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

---

## 🔑 Key Technical Decisions

### Price Snapshotting
When a vendor places an order, `priceAtOrder` is saved as a snapshot — not a reference to the live listing price. This means historical orders never silently change if a supplier later updates their pricing.

### Debounced Search
Vendor search uses a 400ms debounce on the search input — the API is only called once the user pauses typing, not on every keystroke, preventing unnecessary load.

### Compound Indexing
The `Listing` collection is indexed on `{ itemName: 1, area: 1 }` — matching the most common vendor query pattern (search by item within an area) for fast lookups as data grows.

### Role-Based Routing
A single auth system handles both vendors and suppliers. After login, `user.role` determines which dashboard experience is served — vendors see the search/order flow, suppliers see their product and order management flow.

### Denormalized Area Field
The `area` field is copied directly onto each listing (from the supplier's profile) rather than being joined at query time. This keeps the vendor's main search query a single-collection operation with no joins.

---

## 👥 Team

| Name                                | Role |
| :--- -----------------------| :------------------------------------------------------|
| **Ajay Buwade**             | Full-stack architecture, backend API |
| **Chandrashekhar Dhobare**  | Supplier dashboard UI |
| **Richa Biswas**            | Vendor dashboard UI |
| **Ramiz Raza**              | Vendor dashboard UI |

---

## 📄 License

MIT License — feel free to use this project as a reference or starting point.
