import api from './api';

// Create complaint
export const createComplaint = async (complaintData) => {
  const response = await api.post('/complaints', complaintData);
  return response.data;
};

// Get complaints
export const getComplaints = async (params = {}) => {
  const response = await api.get('/complaints', { params });
  return response.data;
};

// Get complaint by ID
export const getComplaintById = async (id) => {
  const response = await api.get(`/complaints/${id}`);
  return response.data;
};

// Update complaint status
export const updateComplaintStatus = async (id, statusData) => {
  const response = await api.patch(`/complaints/${id}/status`, statusData);
  return response.data;
};

// Get user complaints
export const getUserComplaints = async (userId) => {
  const response = await api.get(`/complaints/user/${userId}`);
  return response.data;
};

// Upvote complaint
export const upvoteComplaint = async (id) => {
  const response = await api.post(`/complaints/${id}/upvote`);
  return response.data;
};

// Get resolved complaints
export const getResolvedComplaints = async (params = {}) => {
  const response = await api.get('/complaints/resolved', { params });
  return response.data;
};

// Upload images
export const uploadImages = async (formData) => {
  const response = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};