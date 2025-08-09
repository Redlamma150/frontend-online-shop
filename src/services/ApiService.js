import axios from "axios";

const BASE_URL = "http://localhost:9000";

// ---- Auth helpers ----
const setAuthHeaders = (token) => {
  console.log("token:", token);
  localStorage.setItem("token", token);
};
export const getToken = () => localStorage.getItem("token");
const getAuthHeaders = () => ({ Authorization: `Bearer ${getToken()}` });
export const removeAuthHeaders = () => localStorage.removeItem("token");

// ---- Auth / Users ----
export const register = (user) =>
  axios.post(`${BASE_URL}/users/api/register`, user);

export const login = async (credentials) => {
  const { data } = await axios.post(`${BASE_URL}/authenticate`, credentials);
  const jwtToken = data.jwt;
  setAuthHeaders(jwtToken);
  return data;
};

export const fetchCurrentUser = () =>
  axios.get(`${BASE_URL}/users`, { headers: getAuthHeaders() });

export const updateCurrentUser = (payload) =>
  axios.put(`${BASE_URL}/users`, payload, { headers: getAuthHeaders() });

export const deleteCurrentUser = () =>
  axios.delete(`${BASE_URL}/users`, { headers: getAuthHeaders() });

export const changePassword = (oldPassword, newPassword) =>
  axios.put(
    `${BASE_URL}/users/change-password`,
    { old_password: oldPassword, new_password: newPassword },
    { headers: getAuthHeaders() }
  );

// ---- Items ----
export const fetchItems = () => axios.get(`${BASE_URL}/items`);
export const fetchItemById = (id) => axios.get(`${BASE_URL}/items/${id}`);
export const searchItems = (query) =>
  axios.get(`${BASE_URL}/items/search`, { params: { query } });

// ---- Favorites ----
export const addFavorite = (itemId) =>
  axios.post(`${BASE_URL}/api/favorites/${itemId}`, null, {
    headers: getAuthHeaders(),
  });

export const removeFavorite = (itemId) =>
  axios.delete(`${BASE_URL}/api/favorites/${itemId}`, {
    headers: getAuthHeaders(),
  });

export const isFavorite = (itemId) =>
  axios.get(`${BASE_URL}/api/favorites/exists/${itemId}`, {
    headers: getAuthHeaders(),
  });

export const getFavorites = () =>
  axios.get(`${BASE_URL}/api/favorites`, { headers: getAuthHeaders() });

// ---- Orders (TEMP + CLOSED) ----
// +1 לפריט
export const addItemToOrder = (itemId) =>
  axios.post(`${BASE_URL}/api/orders/add/${itemId}`, null, {
    headers: getAuthHeaders(),
  });

// -1 (אם הייתה 1 → מחיקה)
export const decreaseItemQuantity = (itemId) =>
  axios.put(`${BASE_URL}/api/orders/decrease/${itemId}`, null, {
    headers: getAuthHeaders(),
  });

// מחיקה מלאה של פריט מההזמנה
export const removeItemFromOrder = (itemId) =>
  axios.delete(`${BASE_URL}/api/orders/remove/${itemId}`, {
    headers: getAuthHeaders(),
  });

// ניקוי עגלה (מחיקת TEMP בלבד)
export const cancelTempOrder = () =>
  axios.delete(`${BASE_URL}/api/orders/temp`, { headers: getAuthHeaders() });

// שליפת פריטי ההזמנה הזמנית (TEMP)
export const getTempOrderItems = () =>
  axios.get(`${BASE_URL}/api/orders/temp/items`, {
    headers: getAuthHeaders(),
  });

// מחיקת הזמנה סגורה לפי מזהה
export const deleteClosedOrder = (orderId) =>
  axios.delete(`${BASE_URL}/api/orders/closed/${orderId}`, {
    headers: getAuthHeaders(),
  });


// השלמת הזמנה (ל־CLOSE)
export const completeOrder = (address) =>
  axios
    .put(`${BASE_URL}/api/orders/complete`, null, {
      headers: getAuthHeaders(),
      params: { address },
    })
    .then((res) => res.data);

// שליפת הזמנות ופריטים
export const getUserOrders = () =>
  axios.get(`${BASE_URL}/api/orders`, { headers: getAuthHeaders() });

export const getOrderItems = (orderId) =>
  axios.get(`${BASE_URL}/api/orders/${orderId}/items`, {
    headers: getAuthHeaders(),
  });

// הזמנה סגורה לפי id
export const getClosedOrder = (orderId) =>
  axios.get(`${BASE_URL}/api/orders/closed/${orderId}`, {
    headers: getAuthHeaders(),
  });

// הזמנה סגורה האחרונה
export const getLatestClosedOrderItems = async () => {
  const { data: orders } = await getUserOrders();
  const closedOrder = orders.find((o) => o.status === "CLOSE");
  if (!closedOrder) throw new Error("No closed order found.");
  const { data: items } = await getOrderItems(closedOrder.id);
  return { items, order: closedOrder };
};
