import React, { useState, useEffect } from 'react';
import { getResolvedComplaints } from '../services/complaintService';
import { Filter, MapPin } from 'lucide-react';

const PublicView = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [viewMode, setViewMode] = useState('grid'); // grid or map

  useEffect(() => {
    loadComplaints();
  }, [categoryFilter, page]);

  const loadComplaints = async () => {
    setLoading(true);
    try {
      const params = {
        page,
        pageSize: 12,
        status: 'resolved'
      };
      
      if (categoryFilter !== 'all') {
        params.category = categoryFilter;
      }
      
      const data = await getResolvedComplaints(params);
      setComplaints(data.complaints);
      setTotalPages(data.pages);
    } catch (error) {
      console.error('Error loading complaints:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryFilterChange = (newFilter) => {
    setCategoryFilter(newFilter);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Resolved Issues</h1>
        <p className="text-gray-600">See how we're improving our city together</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-card p-4 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center">
            <Filter className="mr-2 text-gray-500" size={20} />
            <span className="font-medium text-gray-700 mr-2">Filter:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleCategoryFilterChange('all')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                categoryFilter === 'all'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              All Categories
            </button>
            <button
              onClick={() => handleCategoryFilterChange('pothole')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                categoryFilter === 'pothole'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              Pothole
            </button>
            <button
              onClick={() => handleCategoryFilterChange('garbage')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                categoryFilter === 'garbage'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              Garbage
            </button>
            <button
              onClick={() => handleCategoryFilterChange('streetlight')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                categoryFilter === 'streetlight'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              Streetlight
            </button>
            <button
              onClick={() => handleCategoryFilterChange('drainage')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                categoryFilter === 'drainage'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              Drainage
            </button>
          </div>
        </div>
      </div>

      {/* Complaints Grid */}
      {complaints.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complaints.map((complaint) => (
            <div key={complaint._id} className="bg-white rounded-xl shadow-card overflow-hidden hover:shadow-lg transition-shadow">
              {/* Before/After Photos */}
              <div className="h-48 grid grid-cols-2 gap-1">
                {complaint.photos && complaint.photos.length > 0 ? (
                  <img
                    src={complaint.photos[0].url}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="bg-gray-200 flex items-center justify-center">
                    <MapPin className="text-gray-400" size={32} />
                  </div>
                )}
                {complaint.resolutionPhotos && complaint.resolutionPhotos.length > 0 ? (
                  <img
                    src={complaint.resolutionPhotos[0].url}
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="bg-gray-200 flex items-center justify-center">
                    <MapPin className="text-gray-400" size={32} />
                  </div>
                )}
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full capitalize">
                    {complaint.category}
                  </span>
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                    Resolved
                  </span>
                </div>

                <h3 className="font-bold text-lg mb-2 line-clamp-2">
                  {complaint.title}
                </h3>

                <div className="flex items-center text-gray-600 text-sm">
                  <MapPin size={16} className="mr-1" />
                  <span className="truncate">{complaint.location.address}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-card p-12 text-center">
          <MapPin className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No resolved complaints found</h3>
          <p className="text-gray-500">
            {categoryFilter === 'all'
              ? "There are no resolved complaints yet."
              : `There are no resolved complaints in the "${categoryFilter}" category.`}
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8">
          <nav className="flex items-center space-x-2">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className={`px-3 py-1 rounded-md ${
                page === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Previous
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => handlePageChange(i + 1)}
                className={`px-3 py-1 rounded-md ${
                  page === i + 1
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {i + 1}
              </button>
            ))}
            
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className={`px-3 py-1 rounded-md ${
                page === totalPages
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Next
            </button>
          </nav>
        </div>
      )}
    </div>
  );
};

export default PublicView;