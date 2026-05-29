import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const studentService = {
  getAll: async (search = '', classSection = '') => {
    const response = await api.get('/students', {
      params: { q: search, classSection }
    });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/students/${id}`);
    return response.data;
  },

  create: async (studentData) => {
    const response = await api.post('/students', studentData);
    return response.data;
  },

  update: async (id, studentData) => {
    const response = await api.put(`/students/${id}`, studentData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/students/${id}`);
    return response.data;
  }
};

export const attendanceService = {
  getByDate: async (date) => {
    const response = await api.get('/attendance', {
      params: { date }
    });
    return response.data;
  },

  save: async (date, records) => {
    const response = await api.post('/attendance', { date, records });
    return response.data;
  },

  getAnalytics: async () => {
    const response = await api.get('/attendance/analytics');
    return response.data;
  }
};

export default api;
