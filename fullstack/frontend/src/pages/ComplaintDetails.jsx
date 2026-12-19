import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { getComplaintById, upvoteComplaint } from '../services/complaintService';
import StatusBadge from '../components/StatusBadge';
import { MapPin, ThumbsUp, Calendar, User, ArrowLeft } from 'lucide-react';

const ComplaintDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [upvoting, setUpvoting] = useState(false);
  const { register, handleSubmit } = useForm();

  useEffect(() => {
    loadComplaint();
  }, [id]);

  const loadComplaint = async () => {
    try {
      const data = await getComplaintById(id);
      setComplaint(data);
    } catch (error) {
      toast.error('Failed to load complaint details');
      navigate('/complaints/my');
    } finally {
      setLoading(false);
    }
  };

  const handleUpvote = async () => {
    if (upvoting) return;
    
    setUpvoting(true);
    try {
      const data = await upvoteComplaint(id);
      setComplaint(prev => ({
        ...prev,
        upvotes: data.upvotes,
        upvotedBy: [...prev.upvotedBy, 'current_user'] // Simplified for frontend
      }));
      toast.success('Complaint upvoted!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upvote complaint');
    } finally {
      setUpvoting(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-blue-600 hover:text-blue-800 mb-6"
      >
        <ArrowLeft className="mr-2" size={20} />
        Back
      </button>

      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{complaint.title}</h1>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center text-gray-600">
                  <MapPin size={18} className="mr-1" />
                  <span>{complaint.location.address}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar size={18} className="mr-1" />
                  <span>{formatDate(complaint.createdAt)}</span>
                </div>
                <StatusBadge status={complaint.status} />
              </div>
            </div>
            <button
              onClick={handleUpvote}
              disabled={upvoting}
              className={`flex items-center px-4 py-2 rounded-lg font-medium ${
                upvoting
                  ? 'bg-gray-100 text-gray-500'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <ThumbsUp size={18} className="mr-2" />
              {complaint.upvotes} Upvote
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Description */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Description</h2>
                <p className="text-gray-700 whitespace-pre-line">{complaint.description}</p>
              </div>

              {/* Photos */}
              {complaint.photos && complaint.photos.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4">Photos</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {complaint.photos.map((photo, index) => (
                      <div key={index} className="rounded-lg overflow-hidden shadow-sm">
                        <img
                          src={photo.url}
                          alt={`Complaint ${index + 1}`}
                          className="w-full h-40 object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Resolution Photos */}
              {complaint.resolutionPhotos && complaint.resolutionPhotos.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4">Resolution Photos</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {complaint.resolutionPhotos.map((photo, index) => (
                      <div key={index} className="rounded-lg overflow-hidden shadow-sm">
                        <img
                          src={photo.url}
                          alt={`Resolution ${index + 1}`}
                          className="w-full h-40 object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Status History */}
              {complaint.statusHistory && complaint.statusHistory.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4">Status History</h2>
                  <div className="space-y-4">
                    {complaint.statusHistory.map((history, index) => (
                      <div key={index} className="flex">
                        <div className="flex flex-col items-center mr-4">
                          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                          {index !== complaint.statusHistory.length - 1 && (
                            <div className="w-0.5 h-full bg-gray-300"></div>
                          )}
                        </div>
                        <div className="pb-4">
                          <div className="flex items-center mb-1">
                            <StatusBadge status={history.status} />
                            <span className="ml-2 text-sm text-gray-500">
                              {formatDate(history.updatedAt)}
                            </span>
                          </div>
                          {history.comment && (
                            <p className="text-gray-700">{history.comment}</p>
                          )}
                          {history.updatedBy && (
                            <div className="flex items-center mt-2 text-sm text-gray-500">
                              <User size={14} className="mr-1" />
                              <span>Updated by admin</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold mb-3">Complaint Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Category</p>
                    <p className="capitalize">{complaint.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Complaint ID</p>
                    <p className="font-mono">{complaint.complaintId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Submitted By</p>
                    <p>{complaint.userId.fullName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Submitted On</p>
                    <p>{formatDate(complaint.createdAt)}</p>
                  </div>
                  {complaint.resolvedAt && (
                    <div>
                      <p className="text-sm text-gray-500">Resolved On</p>
                      <p>{formatDate(complaint.resolvedAt)}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;