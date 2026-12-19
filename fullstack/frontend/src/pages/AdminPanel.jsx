import React, { useState, useEffect } from 'react';
import { getComplaints, updateComplaintStatus } from '../services/complaintService';
import { getStats } from '../services/analyticsService';
import ComplaintTable from '../components/ComplaintTable';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Filter, BarChart3 } from 'lucide-react';

const AdminPanel = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadComplaints = async () => {
    setLoading(true);
    try {
      const params = {
        page,
        pageSize: 10
      };
      
      if (filter !== 'all') {
        params.status = filter;
      }
      
      if (categoryFilter !== 'all') {
        params.category = categoryFilter;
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

  const loadStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  useEffect(() => {
    loadComplaints();
    loadStats();
  }, [filter, categoryFilter, page]);

  const handleStatusUpdate = async (complaintId, statusData) => {
    try {
      const updatedComplaint = await updateComplaintStatus(complaintId, statusData);
      setComplaints(complaints.map(c => 
        c._id === complaintId ? updatedComplaint : c
      ));
      loadStats(); // Refresh stats
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to update status' };
    }
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setPage(1);
  };

  const handleCategoryFilterChange = (newFilter) => {
    setCategoryFilter(newFilter);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  // Format stats for chart
  const chartData = stats ? stats.categories.map(cat => ({
    name: cat._id.charAt(0).toUpperCase() + cat._id.slice(1),
    count: cat.count
  })) : [];

  if (loading && !stats) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <BarChart3 className="text-blue-600" size={24} />
              </div>
              <div className="ml-4">
                <p className="text-muted text-sm">Total</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center">
              <div className="bg-warning p-3 rounded-lg">
                <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
              </div>
              <div className="ml-4">
                <p className="text-muted text-sm">Pending</p>
                <p className="text-2xl font-bold">{stats.pending}</p>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
              </div>
              <div className="ml-4">
                <p className="text-muted text-sm">In Progress</p>
                <p className="text-2xl font-bold">{stats.inProgress}</p>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center">
              <div className="bg-success p-3 rounded-lg">
                <div className="w-6 h-6 bg-green-500 rounded-full"></div>
              </div>
              <div className="ml-4">
                <p className="text-muted text-sm">Resolved</p>
                <p className="text-2xl font-bold">{stats.resolved}</p>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center">
              <div className="bg-danger p-3 rounded-lg">
                <div className="w-6 h-6 bg-red-500 rounded-full"></div>
              </div>
              <div className="ml-4">
                <p className="text-muted text-sm">Rejected</p>
                <p className="text-2xl font-bold">{stats.rejected}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chart */}
      {chartData.length > 0 && (
        <div className="card mb-8">
          <h2 className="text-xl font-semibold mb-4">Complaints by Category</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#3B82F6" name="Number of Complaints" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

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

      {/* Complaints Table */}
      <div className="card">
        <ComplaintTable 
          complaints={complaints} 
          onUpdateStatus={handleStatusUpdate}
          loading={loading}
        />
      </div>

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

export default AdminPanel;