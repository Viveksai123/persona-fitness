import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'https://persona-fitness.onrender.com/api';

const api = axios.create({
  baseURL: `${API_URL}/transactions`,
  timeout: 5000,
});

export const fetchTransactions = () => api.get('/');
export const fetchTransaction = (id) => api.get(`/${id}`);
export const createTransaction = (data) => api.post('/', data);
export const updateTransaction = (id, data) => api.put(`/${id}`, data);
export const deleteTransaction = (id) => api.delete(`/${id}`);

