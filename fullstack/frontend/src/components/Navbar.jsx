import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import NotificationBell from './NotificationBell';
import { MapPin, User, LogOut, Home, FileText, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <MapPin className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Improve My City</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium flex items-center">
              <Home className="mr-1" size={18} />
              Home
            </Link>
            <Link to="/public" className="text-gray-700 hover:text-blue-600 font-medium">
              Public View
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/complaints/new" className="text-gray-700 hover:text-blue-600 font-medium flex items-center">
                  <FileText className="mr-1" size={18} />
                  Report Issue
                </Link>
                <Link to="/complaints/my" className="text-gray-700 hover:text-blue-600 font-medium">
                  My Complaints
                </Link>
                {user?.role === 'admin' && (
                  <Link to="/admin" className="text-gray-700 hover:text-blue-600 font-medium flex items-center">
                    <Shield className="mr-1" size={18} />
                    Admin Panel
                  </Link>
                )}
              </>
            )}
          </div>

          <div className="flex items-center">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <NotificationBell />
                <div className="flex items-center">
                  <User className="h-6 w-6 text-gray-600 mr-2" />
                  <span className="text-gray-700 font-medium">{user?.fullName}</span>
                  {user?.role === 'admin' && (
                    <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                      Admin
                    </span>
                  )}
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center text-gray-700 hover:text-blue-600 font-medium"
                >
                  <LogOut className="mr-1" size={18} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;