import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createComplaint, uploadImages } from '../services/complaintService';
import ComplaintForm from '../components/ComplaintForm';

const CreateComplaint = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Upload images first if any
      let photos = [];
      if (data.images && data.images.length > 0) {
        const formData = new FormData();
        for (let i = 0; i < data.images.length; i++) {
          formData.append('images', data.images[i]);
        }
        
        const uploadedImages = await uploadImages(formData);
        photos = uploadedImages;
      }

      // Handle location data properly
      let locationData = null;
      if (data.location) {
        locationData = {
          address: data.location.address || 'Location not specified',
          coordinates: {
            lat: data.location.coordinates?.lat || 0,
            lng: data.location.coordinates?.lng || 0
          }
        };
      } else {
        // Provide default location data if none was selected
        locationData = {
          address: 'Location not specified',
          coordinates: { lat: 0, lng: 0 }
        };
      }

      // Create complaint
      const complaintData = {
        title: data.title,
        description: data.description,
        category: data.category,
        location: locationData,
        photos
      };

      const complaint = await createComplaint(complaintData);
      toast.success('Complaint submitted successfully!');
      navigate(`/complaints/${complaint._id}`);
    } catch (error) {
      console.error('Complaint submission error:', error);
      toast.error(error.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="max-w-4xl mx-auto card mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Report a New Issue</h1>
        <p className="text-muted mb-6">
          Help improve your community by reporting civic issues in your area.
        </p>
        
        <ComplaintForm onSubmit={onSubmit} loading={loading} />
      </div>
    </div>
  );
};

export default CreateComplaint;