import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://ecommerce-backend-production-f2c1.up.railway.app/api';

// ─── Helper: Auth Token lena ───────────────────────────────────────────────
const getToken = async () => {
  const token = await AsyncStorage.getItem('userToken');
  return token;
};

// ─── Helper: Common Headers ────────────────────────────────────────────────
const getHeaders = async (requiresAuth = false) => {
  const headers = { 'Content-Type': 'application/json' };
  if (requiresAuth) {
    const token = await getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// ─── Helper: Response handle karna ────────────────────────────────────────
const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Kuch galat ho gaya. Dobara try karein.');
  }
  return data;
};

// ══════════════════════════════════════════════════════════════════════════════
// AUTH APIs
// ══════════════════════════════════════════════════════════════════════════════

// Signup
export const signup = async (name, email, password) => {
  const response = await fetch(`${BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify({ name, email, password }),
  });
  const data = await handleResponse(response);

  // Token aur user save karo
  if (data.token) {
    await AsyncStorage.setItem('userToken', data.token);
    await AsyncStorage.setItem('userData', JSON.stringify(data.user));
  }
  return data;
};

// Login
export const login = async (email, password) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify({ email, password }),
  });
  const data = await handleResponse(response);

  // Token aur user save karo
  if (data.token) {
    await AsyncStorage.setItem('userToken', data.token);
    await AsyncStorage.setItem('userData', JSON.stringify(data.user));
  }
  return data;
};

// Logout — token clear karo
export const logout = async () => {
  await AsyncStorage.removeItem('userToken');
  await AsyncStorage.removeItem('userData');
};

// Stored user data lena (app restart pe kaam aata hai)
export const getStoredUser = async () => {
  const userData = await AsyncStorage.getItem('userData');
  return userData ? JSON.parse(userData) : null;
};

// Token check karna (auto-login ke liye)
export const isLoggedIn = async () => {
  const token = await getToken();
  return !!token;
};

// ══════════════════════════════════════════════════════════════════════════════
// PRODUCTS APIs
// ══════════════════════════════════════════════════════════════════════════════

// Saare products fetch karna
export const fetchProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`, {
    method: 'GET',
    headers: await getHeaders(),
  });
  return handleResponse(response);
};

// Single product fetch karna
export const fetchProductById = async (productId) => {
  const response = await fetch(`${BASE_URL}/products/${productId}`, {
    method: 'GET',
    headers: await getHeaders(),
  });
  return handleResponse(response);
};

// ══════════════════════════════════════════════════════════════════════════════
// CART APIs
// ══════════════════════════════════════════════════════════════════════════════

// Cart fetch karna
export const fetchCart = async () => {
  const response = await fetch(`${BASE_URL}/cart`, {
    method: 'GET',
    headers: await getHeaders(true),
  });
  return handleResponse(response);
};

// Cart mein item add karna
export const addToCartAPI = async (productId, quantity, size) => {
  const response = await fetch(`${BASE_URL}/cart/add`, {
    method: 'POST',
    headers: await getHeaders(true),
    body: JSON.stringify({ productId, quantity, size }),
  });
  return handleResponse(response);
};

// Cart item ki quantity update karna
export const updateCartItemAPI = async (productId, quantity, size) => {
  const response = await fetch(`${BASE_URL}/cart/update`, {
    method: 'PUT',
    headers: await getHeaders(true),
    body: JSON.stringify({ productId, quantity, size }),
  });
  return handleResponse(response);
};

// Cart se item remove karna
export const removeFromCartAPI = async (productId, size) => {
  const response = await fetch(`${BASE_URL}/cart/remove`, {
    method: 'DELETE',
    headers: await getHeaders(true),
    body: JSON.stringify({ productId, size }),
  });
  return handleResponse(response);
};

// Poora cart clear karna (order place ke baad)
export const clearCartAPI = async () => {
  const response = await fetch(`${BASE_URL}/cart/clear`, {
    method: 'DELETE',
    headers: await getHeaders(true),
  });
  return handleResponse(response);
};

// ══════════════════════════════════════════════════════════════════════════════
// ORDERS APIs
// ══════════════════════════════════════════════════════════════════════════════

// Order place karna
export const placeOrder = async (address, paymentMethod) => {
  const response = await fetch(`${BASE_URL}/orders/place`, {
    method: 'POST',
    headers: await getHeaders(true),
    body: JSON.stringify({ address, paymentMethod }),
  });
  return handleResponse(response);
};

// Order history fetch karna
export const fetchOrderHistory = async () => {
  const response = await fetch(`${BASE_URL}/orders/history`, {
    method: 'GET',
    headers: await getHeaders(true),
  });
  return handleResponse(response);
};