const ADMIN_PASSWORD_KEY = "nexora-admin-password";

export const getAdminPassword = () => sessionStorage.getItem(ADMIN_PASSWORD_KEY) || "";
export const setAdminPassword = (password) => sessionStorage.setItem(ADMIN_PASSWORD_KEY, password);
export const clearAdminPassword = () => sessionStorage.removeItem(ADMIN_PASSWORD_KEY);

export async function apiRequest(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  const adminPassword = getAdminPassword();
  if (adminPassword) headers["x-admin-password"] = adminPassword;

  let response;
  try {
    response = await fetch(`/api${path}`, { ...options, headers });
  } catch {
    throw new Error("Could not connect to the backend. Is the server running?");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "The request failed. Please try again.");
  }
  return data;
}

export const placeOrder = (order) => apiRequest("/orders", { method: "POST", body: JSON.stringify(order) });
export const loginAdmin = (password) =>
  apiRequest("/admin/login", {
    method: "POST",
    body: JSON.stringify({ password }),
    headers: { "x-admin-password": password },
  });
export const getAdminOrders = () => apiRequest("/admin/orders");
export const updateOrderStatus = (id, status) =>
  apiRequest(`/admin/orders/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
export const deleteOrder = (id) =>
  apiRequest(`/admin/orders/${encodeURIComponent(id)}`, { method: "DELETE" });
