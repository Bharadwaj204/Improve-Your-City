import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ThumbsUp, Calendar } from 'lucide-react';
import StatusBadge from './StatusBadge';

const ComplaintCard = ({ complaint }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="card hover:shadow-lg transition">
      {/* Image */}
      {complaint.photos && complaint.photos.length > 0 ? (
        <div className="h-48 overflow-hidden rounded-lg">
          <img
            src={complaint.photos[0].url}
            alt={complaint.title}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="h-48 bg-gray flex items-center justify-center rounded-lg">
          <MapPin className="text-muted" size={48} />
        </div>
      )}

      <div className="p-4">
        {/* Category and Status */}
        <div className="flex justify-between items-start mb-2">
          <span className="badge badge-primary capitalize">
            {complaint.category}
          </span>
          <StatusBadge status={complaint.status} />
        </div>

        {/* Title */}
        <h3 className="font-bold text-lg mb-2 line-clamp-2">
          <Link to={`/complaints/${complaint._id}`} className="text-gray-900 hover:text-primary">
            {complaint.title}
          </Link>
        </h3>

        {/* Location */}
        <div className="flex items-center text-muted text-sm mb-3">
          <MapPin size={16} className="mr-1" />
          <span className="truncate">{complaint.location.address}</span>
        </div>

        {/* Stats */}
        <div className="flex justify-between items-center text-sm text-muted">
          <div className="flex items-center">
            <ThumbsUp size={16} className="mr-1" />
            <span>{complaint.upvotes} upvotes</span>
          </div>
          <div className="flex items-center">
            <Calendar size={16} className="mr-1" />
            <span>{formatDate(complaint.createdAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintCard;