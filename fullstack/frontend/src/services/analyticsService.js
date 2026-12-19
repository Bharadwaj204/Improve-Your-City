import api from './api';

// Get analytics stats
export const getStats = async () => {
  const response = await api.get('/analytics/stats');
  return response.data;
};