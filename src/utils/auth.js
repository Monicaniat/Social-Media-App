import { getUserProfile } from '../services/authService';

// Authentication utility functions
export const isAuthenticated = () => {
  const token = localStorage.getItem('authToken');
  return !!token;
};

export const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

export const getUserData = () => {
  const userData = localStorage.getItem('userData');
  try {
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Error parsing user data:', error);
    return null;
  }
};

export const logout = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userData');
  window.location.href = '/login';
};

// Fetch and store fresh user data from API
export const refreshUserData = async () => {
  const token = getAuthToken();
  if (!token) {
    throw new Error('No authentication token found');
  }

  try {
    const profileData = await getUserProfile(token);
    
    // Store the fresh user data
    const userData = {
      name: profileData.user?.name || profileData.name || 'User',
      email: profileData.user?.email || profileData.email || '',
      id: profileData.user?.id || profileData.id || profileData.user?._id || '',
      dateOfBirth: profileData.user?.dateOfBirth || profileData.dateOfBirth || '',
      gender: profileData.user?.gender || profileData.gender || '',
      ...profileData.user // Include any other user properties
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));
    return userData;
  } catch (error) {
    console.error('Failed to refresh user data:', error);
    throw error;
  }
};

// Check if token is expired (basic check)
export const isTokenExpired = (token) => {
  if (!token) return true;
  
  try {
    // Basic JWT token check (this is a simple implementation)
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;
    return payload.exp < currentTime;
  } catch (error) {
    console.error('Token validation error:', error);
    return true;
  }
};