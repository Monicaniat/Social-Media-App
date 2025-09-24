import { useState } from 'react';
import { uploadProfilePhoto } from '../services/profileService';
import { getAuthToken } from '../utils/auth';

export const useUploadPhoto = (onSuccess) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const uploadPhoto = async (photoFile) => {
    if (!photoFile) {
      setError('Please select a photo to upload');
      return;
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(photoFile.type)) {
      setError('Please select a valid image file (JPG, PNG, or GIF)');
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (photoFile.size > maxSize) {
      setError('Photo size must be less than 5MB');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = getAuthToken();
      const result = await uploadProfilePhoto(token, photoFile);
      
      setSuccess('Profile photo updated successfully!');
      
      if (onSuccess) {
        onSuccess(result);
      }
      
      return result;
    } catch (err) {
      setError(err.message || 'Failed to upload photo');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearMessages = () => {
    setError('');
    setSuccess('');
  };

  return {
    uploadPhoto,
    loading,
    error,
    success,
    clearMessages
  };
};