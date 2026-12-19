import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getComplaints } from '../services/complaintService';
import ComplaintCard from '../components/ComplaintCard';
import { Filter, Plus, MapPin } from 'lucide-react';

const MyComplaints = () => {
  const { user } = useContext(AuthContext);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadComplaints = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const params = {
        page,
        pageSize: 10
      };
      
      if (filter !== 'all') {
        params.status = filter;
      }
      
      const data = await getComplaints(params);
      setComplaints(data.complaints);
      setTotalPages(data.pages);
    } catch (error) {
      console.error('Error loading complaints:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, [user, filter, page]);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Complaints</h1>
          <p className="text-muted">View and manage your submitted complaints</p>
        </div>
        <Link
          to="/complaints/new"
          className="btn btn-primary mt-4 md:mt-0 flex items-center"
        >
          <Plus className="mr-2" size={20} />
          New Complaint
        </Link>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center">
            <Filter className="mr-2 text-muted" size={20} />
            <span className="font-medium text-gray-700 mr-2">Filter:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleFilterChange('all')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                filter === 'all'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray text-muted hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => handleFilterChange('pending')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                filter === 'pending'
                  ? 'bg-warning text-yellow-800'
                  : 'bg-gray text-muted hover:bg-gray-200'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => handleFilterChange('in_progress')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                filter === 'in_progress'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray text-muted hover:bg-gray-200'
              }`}
            >
              In Progress
            </button>
            <button
              onClick={() => handleFilterChange('resolved')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                filter === 'resolved'
                  ? 'bg-success text-green-800'
                  : 'bg-gray text-muted hover:bg-gray-200'
              }`}
            >
              Resolved
            </button>
            <button
              onClick={() => handleFilterChange('rejected')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                filter === 'rejected'
                  ? 'bg-danger text-red-800'
                  : 'bg-gray text-muted hover:bg-gray-200'
              }`}
            >
              Rejected
            </button>
          </div>
        </div>
      </div>

      {/* Complaints List */}
      {complaints.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complaints.map((complaint) => (
            <ComplaintCard key={complaint._id} complaint={complaint} />
          ))}
        </div>
      ) : (
        <div className="card text-center">
          <MapPin className="mx-auto h-12 w-12 text-muted mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No complaints found</h3>
          <p className="text-muted mb-6">
            {filter === 'all'
              ? "You haven't submitted any complaints yet."
              : `You don't have any complaints with status "${filter}".`}
          </p>
          <Link
            to="/complaints/new"
            className="btn btn-primary"
          >
            Report Your First Issue
          </Link>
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
                  ? 'text-muted cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray'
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
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray'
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
                  ? 'text-muted cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray'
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

export default MyComplaints;