import api from './api';

// Get user notifications
export const getNotifications = async () => {
  const response = await api.get('/notifications');
  return response.data;
};

// Mark notification as read
export const markAsRead = async (id) => {
  const response = await api.patch(`/notifications/${id}/read`);
  return response.data;
};

// Get unread notifications count
export const getUnreadCount = async () => {
  const response = await api.get('/notifications/unread');
  return response.data;
};