import { useState } from 'react';
import { updatePost } from '../services/postsService';
import { getAuthToken } from '../utils/auth';

export const useEditPost = (originalPost, onPostUpdated) => {
  const [postData, setPostData] = useState({
    body: originalPost?.body || '',
    image: null // Will be set when user selects new image
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const validatePost = () => {
    if (!postData.body.trim() && !postData.image && !originalPost.image) {
      setError('Post must have either text content or an image.');
      return false;
    }

    if (postData.body.length > 500) {
      setError('Post content must be less than 500 characters.');
      return false;
    }

    return true;
  };

  const updatePostHandler = async () => {
    if (!validatePost()) {
      return false;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = getAuthToken();
      if (!token) {
        throw new Error('Authentication token not found');
      }

      // Prepare data for update - only include changed fields
      const updateData = {};
      
      // Always include body (even if empty, to allow text-only updates)
      updateData.body = postData.body;
      
      // Only include image if user selected a new one
      if (postData.image instanceof File) {
        updateData.image = postData.image;
      }

      await updatePost(token, originalPost._id || originalPost.id, updateData);
      
      setSuccess('Post updated successfully!');
      
      // Callback to refresh posts
      if (onPostUpdated) {
        onPostUpdated();
      }
      
      return true;
      
    } catch (err) {
      console.error('Update post error:', err);
      setError(err.message || 'Failed to update post. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setPostData({
      body: originalPost?.body || '',
      image: null
    });
    setError('');
    setSuccess('');
    
    // Clear file input
    const fileInput = document.querySelector('#edit-image-upload');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  return {
    postData,
    setPostData,
    loading,
    error,
    success,
    updatePost: updatePostHandler,
    resetForm
  };
};