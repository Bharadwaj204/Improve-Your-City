import React, { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { MapPin, Upload, X, AlertCircle, Info } from 'lucide-react';
import googleMapsService from '../services/googleMapsService';

const ComplaintForm = ({ onSubmit, loading }) => {
  const { register, handleSubmit, formState: { errors }, setValue, watch, clearErrors } = useForm();
  const [images, setImages] = useState([]);
  const [mapError, setMapError] = useState(null);
  const location = watch('location');
  const isComponentMountedRef = useRef(true);

  // Clean up object URLs when images change or component unmounts
  useEffect(() => {
    isComponentMountedRef.current = true;
    
    const imageFiles = images.filter(img => img instanceof File);
    return () => {
      isComponentMountedRef.current = false;
      
      // Revoke object URLs to prevent memory leaks
      imageFiles.forEach(image => {
        try {
          URL.revokeObjectURL(URL.createObjectURL(image));
        } catch (e) {
          // Ignore errors during cleanup
        }
      });
    };
  }, [images]);

  const handleImageChange = (e) => {
    if (!isComponentMountedRef.current) return;
    
    const files = Array.from(e.target.files);
    if (files.length + images.length > 5) {
      alert('You can only upload a maximum of 5 images');
      return;
    }
    setImages([...images, ...files]);
  };

  const removeImage = (index) => {
    if (!isComponentMountedRef.current) return;
    
    const newImages = [...images];
    const removedImage = newImages.splice(index, 1)[0];
    setImages(newImages);
    
    // Revoke object URL to prevent memory leaks
    if (removedImage instanceof File) {
      try {
        URL.revokeObjectURL(URL.createObjectURL(removedImage));
      } catch (e) {
        // Ignore errors during cleanup
      }
    }
  };

  const handleLocationSelect = (locationData) => {
    if (!isComponentMountedRef.current) return;
    
    setValue('location', locationData);
    clearErrors('location'); // Clear any location errors
    setMapError(null);
  };

  const handleMapError = (error) => {
    if (!isComponentMountedRef.current) return;
    
    setMapError(error);
  };

  // Show Google Maps modal using service
  const showGoogleMapsModal = async () => {
    if (!isComponentMountedRef.current) return;
    
    try {
      const selectedLocation = await googleMapsService.showLocationPicker();
      if (selectedLocation && isComponentMountedRef.current) {
        handleLocationSelect(selectedLocation);
      }
    } catch (err) {
      console.error('Failed to select location:', err);
      if (isComponentMountedRef.current) {
        handleMapError('Failed to load location picker. Make sure your Google Maps API key is properly configured and http://localhost:3000 is in the authorized domains. ' + err.message);
      }
    }
  };

  const onSubmitForm = (data) => {
    if (!isComponentMountedRef.current) return;
    onSubmit({ ...data, images });
  };

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
      {/* Title */}
      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Issue Title
        </label>
        <input
          id="title"
          type="text"
          className={`form-input ${errors.title ? 'error' : ''}`}
          placeholder="Briefly describe the issue"
          {...register('title', {
            required: 'Title is required',
            minLength: {
              value: 5,
              message: 'Title must be at least 5 characters'
            }
          })}
        />
        {errors.title && (
          <p className="mt-1 text-danger text-sm">{errors.title.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Detailed Description
        </label>
        <textarea
          id="description"
          rows={4}
          className={`form-textarea ${errors.description ? 'error' : ''}`}
          placeholder="Provide more details about the issue..."
          {...register('description', {
            required: 'Description is required',
            minLength: {
              value: 10,
              message: 'Description must be at least 10 characters'
            }
          })}
        />
        {errors.description && (
          <p className="mt-1 text-danger text-sm">{errors.description.message}</p>
        )}
      </div>

      {/* Category */}
      <div className="form-group">
        <label htmlFor="category" className="form-label">
          Category
        </label>
        <select
          id="category"
          className={`form-select ${errors.category ? 'error' : ''}`}
          {...register('category', { required: 'Category is required' })}
        >
          <option value="">Select a category</option>
          <option value="pothole">Pothole</option>
          <option value="garbage">Garbage/Trash</option>
          <option value="streetlight">Streetlight</option>
          <option value="drainage">Drainage</option>
          <option value="road">Road Damage</option>
          <option value="other">Other</option>
        </select>
        {errors.category && (
          <p className="mt-1 text-danger text-sm">{errors.category.message}</p>
        )}
      </div>

      {/* Location */}
      <div className="form-group">
        <label className="form-label">
          Location
        </label>
        
        {mapError && (
          <div className="alert alert-warning mb-3">
            <div className="flex items-center">
              <AlertCircle className="mr-2" size={20} />
              <span>Map service unavailable: {mapError}</span>
            </div>
            <p className="text-sm mt-1">You can still submit your complaint without location data. Make sure your Google Maps API key is properly configured and http://localhost:3000 is in the authorized domains.</p>
          </div>
        )}
        
        <div className="border rounded-lg p-4">
          {location ? (
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{location.address}</p>
                <p className="text-sm text-muted">
                  Lat: {location.coordinates.lat}, Lng: {location.coordinates.lng}
                </p>
              </div>
              <button
                type="button"
                onClick={showGoogleMapsModal}
                className="text-primary hover:text-blue-800 font-medium"
              >
                Change Location
              </button>
            </div>
          ) : (
            <div className="text-center">
              <button
                type="button"
                onClick={showGoogleMapsModal}
                className="w-full flex items-center justify-center py-3 text-primary hover:text-blue-800 font-medium border border-dashed border-gray-300 rounded-lg mb-3"
              >
                <MapPin className="mr-2" size={20} />
                Select Location on Map
              </button>
              <div className="bg-info text-info p-3 rounded-lg mb-3 flex items-start">
                <Info className="mr-2 mt-0.5 flex-shrink-0" size={16} />
                <p className="text-sm">
                  Providing a location helps authorities respond faster to your complaint. 
                  If you're unable to select a location, you can still submit your complaint without it.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  // Set a default "no location" value
                  handleLocationSelect({
                    address: 'Location not specified',
                    coordinates: { lat: 0, lng: 0 }
                  });
                }}
                className="text-sm text-muted hover:text-gray-700 font-medium"
              >
                Continue without location
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Images */}
      <div className="form-group">
        <label className="form-label">
          Photos (Max 5)
        </label>
        <div className="border rounded-lg p-4">
          <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-8 h-8 mb-4 text-muted" />
                <p className="mb-2 text-sm text-muted">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-muted">
                  PNG, JPG, GIF up to 10MB
                </p>
              </div>
              <input
                type="file"
                className="hidden"
                multiple
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>
          </div>
          
          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-4">
              {images.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image instanceof File ? URL.createObjectURL(image) : image.url}
                    alt={`Preview ${index}`}
                    className="w-full h-24 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-danger text-white rounded-full p-1 hover:bg-red-600"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary"
        >
          {loading ? (
            <span className="flex items-center">
              <span className="spinner mr-2"></span>
              Submitting...
            </span>
          ) : (
            'Submit Complaint'
          )}
        </button>
      </div>
    </form>
  );
};

export default ComplaintForm;