
const API_BASE_URL = "http://localhost:5000/api";

function getToken() {
  const stored = localStorage.getItem("streetsmart_user");
  if (!stored) return null;
  return JSON.parse(stored).token;
}

async function request(endpoint, options = {}) {
  const token = getToken();

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export const authAPI = {
  register: (userData) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    }),

  login: (credentials) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
};

export const listingsAPI = {
  search: (params) => {
    const query = new URLSearchParams(params).toString();
    return request(`/listings?${query}`);
  },
  getMine: () => request("/listings/mine"),
  create: (listingData) =>
    request("/listings", {
      method: "POST",
      body: JSON.stringify(listingData),
    }),
  update: (id, updates) =>
    request(`/listings/${id}`, {
      method: "PATCH",
      body: JSON.stringify(updates),
    }),
  delete: (id) =>
    request(`/listings/${id}`, {
      method: "DELETE",
    }),
};

export const ordersAPI = {
  place: (orderData) =>
    request("/orders", {
      method: "POST",
      body: JSON.stringify(orderData),
    }),
  getMine: () => request("/orders/mine"),
};