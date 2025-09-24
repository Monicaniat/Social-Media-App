import { useState, useEffect } from 'react';
import { getUserPosts } from '../services/postsService';
import { getAuthToken } from '../utils/auth';

// Custom hook to manage user-specific posts
export const useUserPosts = (userId) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUserPosts = async () => {
    const token = getAuthToken();
    if (!token || !userId) {
      setError(!token ? 'No authentication token found' : 'No user ID provided');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const response = await getUserPosts(token, userId, 50);
      setPosts(response.posts || response || []);
    } catch (err) {
      console.error('Error loading user posts:', err);
      setError('Failed to load user posts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      loadUserPosts();
    }
  }, [userId]); // eslint-disable-line react-hooks/exhaustive-deps

  const refreshUserPosts = () => {
    if (userId) {
      loadUserPosts();
    }
  };

  return {
    posts,
    loading,
    error,
    refreshUserPosts
  };
};