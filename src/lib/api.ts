import axios from 'axios';

const API_BASE_URL = 'http://localhost:5002/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('greendoodle_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (userData: { name: string; email: string; mobile: string }) =>
    api.post('/auth/register', userData),

  login: (userData: { email: string; mobile: string }) =>
    api.post('/auth/login', userData),

  guest: () => api.post('/auth/guest'),

  getCurrentUser: () => api.get('/auth/me'),
};

// Products API
export const productsAPI = {
  getAll: () => api.get('/products'),

  getById: (id: string) => api.get(`/products/${id}`),

  seed: () => api.post('/products/seed'),
};

// Cart API
export const cartAPI = {
  getCart: () => api.get('/cart'),

  addToCart: (productId: string, quantity: number = 1) =>
    api.post('/cart/add', { productId, quantity }),

  updateCartItem: (productId: string, quantity: number) =>
    api.put(`/cart/update/${productId}`, { quantity }),

  removeFromCart: (productId: string) => api.delete(`/cart/remove/${productId}`),

  clearCart: () => api.delete('/cart'),
};

export default api;