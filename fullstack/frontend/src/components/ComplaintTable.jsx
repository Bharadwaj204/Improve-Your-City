import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import StatusBadge from './StatusBadge';
import { MapPin, ThumbsUp, Calendar, Edit3, Upload } from 'lucide-react';

const ComplaintTable = ({ complaints, loading, onStatusUpdate }) => {
  const { register, handleSubmit, reset } = useForm();
  const [editingId, setEditingId] = useState(null);
  const [resolutionPhotos, setResolutionPhotos] = useState([]);

  const handleStatusUpdate = async (complaintId, data) => {
    // Upload resolution photos first if any
    let photos = [];
    if (resolutionPhotos.length > 0) {
      // In a real app, you would upload these to Cloudinary
      // For now, we'll just use the URLs
      photos = resolutionPhotos.map(photo => ({
        url: URL.createObjectURL(photo),
        publicId: `resolution_${Date.now()}_${photo.name}`
      }));
    }

    const result = await onStatusUpdate(complaintId, {
      ...data,
      resolutionPhotos: photos
    });

    if (result.success) {
      toast.success('Status updated successfully');
      setEditingId(null);
      setResolutionPhotos([]);
      reset();
    } else {
      toast.error(result.message);
    }
  };

  const handleResolutionPhotoChange = (e) => {
    const files = Array.from(e.target.files);
    setResolutionPhotos(files);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Complaint
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Location
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Upvotes
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {complaints.length > 0 ? (
              complaints.map((complaint) => (
                <tr key={complaint._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        {complaint.photos && complaint.photos.length > 0 ? (
                          <img
                            className="h-10 w-10 rounded-full object-cover"
                            src={complaint.photos[0].url}
                            alt={complaint.title}
                          />
                        ) : (
                          <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                            <MapPin className="text-gray-500" size={20} />
                          </div>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          <Link to={`/complaints/${complaint._id}`} className="hover:text-blue-600">
                            {complaint.title}
                          </Link>
                        </div>
                        <div className="text-sm text-gray-500">
                          {complaint.complaintId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 capitalize">
                      {complaint.category}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs truncate">
                    {complaint.location.address}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={complaint.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <ThumbsUp size={16} className="mr-1" />
                      {complaint.upvotes}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-1" />
                      {formatDate(complaint.createdAt)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {editingId === complaint._id ? (
                      <form onSubmit={handleSubmit(data => handleStatusUpdate(complaint._id, data))}>
                        <div className="space-y-2">
                          <select
                            {...register('status', { required: true })}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            defaultValue={complaint.status}
                          >
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="rejected">Rejected</option>
                          </select>
                          <textarea
                            {...register('comment')}
                            placeholder="Add a comment..."
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            rows="2"
                          />
                          <div className="flex items-center">
                            <label className="flex items-center text-sm text-gray-600 cursor-pointer">
                              <Upload size={16} className="mr-1" />
                              <span>Resolution Photos</span>
                              <input
                                type="file"
                                className="hidden"
                                multiple
                                accept="image/*"
                                onChange={handleResolutionPhotoChange}
                              />
                            </label>
                            {resolutionPhotos.length > 0 && (
                              <span className="ml-2 text-sm text-gray-500">
                                {resolutionPhotos.length} selected
                              </span>
                            )}
                          </div>
                          <div className="flex space-x-2">
                            <button
                              type="submit"
                              className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(null);
                                setResolutionPhotos([]);
                                reset();
                              }}
                              className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </form>
                    ) : (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setEditingId(complaint._id)}
                          className="text-blue-600 hover:text-blue-900 flex items-center"
                        >
                          <Edit3 size={16} className="mr-1" />
                          Update
                        </button>
                        <Link
                          to={`/complaints/${complaint._id}`}
                          className="text-gray-600 hover:text-gray-900 flex items-center"
                        >
                          View
                        </Link>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-6 py-4 text-center text-sm text-gray-500">
                  No complaints found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComplaintTable;