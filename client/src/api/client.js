import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const UserAPI = {
  getDefaultUser: async () => {
    const res = await api.get('/users/default');
    return res.data.data;
  },
  loginOrCreate: async (email, name) => {
    const res = await api.post('/users', { email, name });
    return res.data.data;
  },
};

export const GamesAPI = {
  search: async (query = '', page = 1) => {
    const res = await api.get('/games/search', {
      params: { search: query, page },
    });
    return res.data;
  },
  getCatalog: async () => {
    const res = await api.get('/games/catalog');
    return res.data.data;
  },
};

export const FavoritesAPI = {
  getUserFavorites: async (userId) => {
    const res = await api.get(`/favorites/user/${userId}`);
    return res.data.data;
  },
  toggleFavorite: async (userId, gameId) => {
    const res = await api.post('/favorites/toggle', { userId, gameId });
    return res.data;
  },
};

export const AlertsAPI = {
  getUserAlerts: async (userId) => {
    const res = await api.get(`/alerts/user/${userId}`);
    return res.data.data;
  },
  createOrUpdate: async (userId, gameId, targetPrice) => {
    const res = await api.post('/alerts', {
      userId,
      gameId,
      targetPrice,
    });
    return res.data;
  },
  remove: async (alertId) => {
    const res = await api.delete(`/alerts/${alertId}`);
    return res.data;
  },
  triggerPriceCheck: async () => {
    const res = await api.post('/alerts/check-prices-now');
    return res.data;
  },
};

export const RecommendationsAPI = {
  getForUser: async (userId) => {
    const res = await api.get(`/recommendations/user/${userId}`);
    return res.data.data;
  },
};

export default api;
