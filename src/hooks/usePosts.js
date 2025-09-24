import { useState, useEffect, useCallback } from 'react';
import { getAllPosts } from '../services/postsService';
import { getAuthToken } from '../utils/auth';
import { debugPosts } from '../utils/postUtils';

// Custom hook to manage posts data
export const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPosts = useCallback(async () => {
    const token = getAuthToken();
    if (!token) {
      setError('No authentication token found');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // Fetch more posts to ensure we get user's posts too
      const response = await getAllPosts(token, 100);
      const postsData = response.posts || response || [];
      
      // Sort posts by creation date (latest first)
      const sortedPosts = postsData.sort((a, b) => {
        const dateA = new Date(a.createdAt || a.created_at || 0);
        const dateB = new Date(b.createdAt || b.created_at || 0);
        return dateB - dateA; // Latest first
      });
      
      setPosts(sortedPosts);
      debugPosts(sortedPosts, 'after fetch and sort');
    } catch (err) {
      console.error('Error loading posts:', err);
      setError('Failed to load posts. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const refreshPosts = useCallback(() => {
    loadPosts();
  }, [loadPosts]);

  return {
    posts,
    loading,
    error,
    refreshPosts
  };
};