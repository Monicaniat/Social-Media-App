import { useState, useEffect, useCallback } from 'react';
import { getPostComments } from '../services/commentsService';
import { getAuthToken } from '../utils/auth';

export const useComments = (postId) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchComments = useCallback(async () => {
    if (!postId) return;
    
    const token = getAuthToken();
    if (!token) {
      setError('No authentication token found');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const response = await getPostComments(token, postId);
      const commentsData = response.comments || response || [];
      
      // Sort comments by creation date (oldest first)
      const sortedComments = commentsData.sort((a, b) => {
        const dateA = new Date(a.createdAt || a.created_at || 0);
        const dateB = new Date(b.createdAt || b.created_at || 0);
        return dateA - dateB;
      });
      
      setComments(sortedComments);
    } catch (err) {
      console.error('Error loading comments:', err);
      setError('Failed to load comments.');
      setComments([]);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const refreshComments = useCallback(() => {
    fetchComments();
  }, [fetchComments]);

  return {
    comments,
    loading,
    error,
    refreshComments
  };
};