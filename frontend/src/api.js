import axios from 'axios';

const API_BASE = `${import.meta.env.VITE_API_URL}/api`;

export const authAPI = {
  login: (email, password) =>
    axios.post(`${API_BASE}/auth/login`, { email, password }),
};

export const inquiryAPI = {
  submit: (name, email, subject, message, category) =>
    axios.post(`${API_BASE}/inquiries`, {
      name,
      email,
      subject,
      message,
      category,
    }),

  getAll: (token) =>
    axios.get(`${API_BASE}/inquiries`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const analyticsAPI = {
  getAnalytics: (token) =>
    axios.get(`${API_BASE}/analytics`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const insightsAPI = {
  getInsights: (token) =>
    axios.get(`${API_BASE}/insights`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};
