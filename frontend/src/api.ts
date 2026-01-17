import axios from 'axios';

const api = axios.create({
    baseURL: '/api/v1', // Proxied via Nginx or Vite
});

export const getStores = () => api.get('/stores').then(res => res.data);
export const getStore = (id: string) => api.get(`/stores/${id}`).then(res => res.data);
export const getStoreInventoryValue = (id: string) => api.get(`/stores/${id}/inventory-value`).then(res => res.data);
export const createStore = (data: any) => api.post('/stores', data).then(res => res.data);
export const updateStore = (id: string, data: any) => api.patch(`/stores/${id}`, data).then(res => res.data);
export const deleteStore = (id: string) => api.delete(`/stores/${id}`).then(res => res.data);

export const getProducts = (params?: any) => api.get('/products', { params }).then(res => res.data);
export const getProduct = (id: string) => api.get(`/products/${id}`).then(res => res.data);
export const createProduct = (data: any) => api.post('/products', data).then(res => res.data);
export const updateProduct = (id: string, data: any) => api.patch(`/products/${id}`, data).then(res => res.data);
export const deleteProduct = (id: string) => api.delete(`/products/${id}`).then(res => res.data);

export default api;
