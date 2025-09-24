import { useState } from 'react';
import { deletePost } from '../services/postsService';
import { getAuthToken } from '../utils/auth';

export const useDeletePost = (onPostDeleted) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const deletePostHandler = async (postId) => {
    if (!postId) {
      setError('Post ID is required');
      return false;
    }

    // Confirm deletion
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this post? This action cannot be undone.'
    );
    
    if (!confirmDelete) {
      return false;
    }

    setLoading(true);
    setError('');

    try {
      const token = getAuthToken();
      if (!token) {
        throw new Error('Authentication token not found');
      }

      await deletePost(token, postId);
      
      // Callback to refresh posts
      if (onPostDeleted) {
        onPostDeleted();
      }
      
      return true;
      
    } catch (err) {
      console.error('Delete post error:', err);
      setError(err.message || 'Failed to delete post. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    deletePost: deletePostHandler
  };
};