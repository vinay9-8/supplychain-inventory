import axios from 'axios';
import demoSnapshot from '../data/demo-snapshot.js';

const configuredBase = String(import.meta.env.VITE_API_BASE_URL || '').trim();
// Development remains live by default. Production builds without explicit
// backend configuration intentionally use the deterministic synthetic snapshot.
export const isDemoMode = !configuredBase && !import.meta.env.DEV;
const baseURL = configuredBase || 'http://localhost:5000/api';
const api = axios.create({ baseURL, timeout: 10000 });

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'The API request failed.';
    return Promise.reject(new Error(message));
  },
);

export const readApiError = (error) => {
  if (!error) return 'Unable to load the dashboard data.';
  return error.message || 'Unable to load the dashboard data.';
};

const read = (endpoint, field, options) =>
  isDemoMode ? Promise.resolve({ data: demoSnapshot[field] }) : api.get(endpoint, options);

export const fetchDashboardSummary = () => read('/dashboard/summary', 'summary');
export const fetchDashboardExport = () => read('/dashboard/export', 'dashboardExport', { responseType: 'blob' });
export const fetchInventory = () => read('/inventory', 'inventory');
export const fetchSuppliers = () => read('/suppliers', 'suppliers');
export const fetchForecasts = () => read('/forecasts', 'forecasts');
export const fetchPurchaseOrders = () => read('/purchase-orders', 'purchaseOrders');
export const fetchShortages = () => read('/shortages', 'shortages');
export const fetchMitigation = () => read('/mitigation', 'mitigation');

export default api;
