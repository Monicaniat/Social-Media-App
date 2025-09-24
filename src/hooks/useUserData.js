import { useState, useEffect } from 'react';
import { getUserData, refreshUserData, isAuthenticated } from '../utils/auth';

// Custom hook to manage user data with refresh capability
export const useUserData = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUserData = async () => {
    if (!isAuthenticated()) {
      setLoading(false);
      return;
    }

    try {
      // First, try to get cached user data
      const cachedData = getUserData();
      if (cachedData && cachedData.name && cachedData.email) {
        setUserData(cachedData);
        setLoading(false);
        return;
      }

      // If no cached data or incomplete data, fetch from API
      setLoading(true);
      const freshData = await refreshUserData();
      setUserData(freshData);
      setError('');
    } catch (err) {
      console.error('Error loading user data:', err);
      setError('Failed to load user profile');
      // Fallback to cached data even if incomplete
      const cachedData = getUserData();
      if (cachedData) {
        setUserData(cachedData);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const refreshData = () => {
    loadUserData();
  };

  return {
    userData,
    loading,
    error,
    refreshData
  };
};