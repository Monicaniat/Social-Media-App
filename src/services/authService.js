// API endpoints and configuration
const API_BASE_URL = 'https://linked-posts.routemisr.com';

// User registration API call
export const registerUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/users/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData)
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Registration failed. Please try again.');
  }

  return await response.json();
};

// User login API call
export const loginUser = async (credentials) => {
  const response = await fetch(`${API_BASE_URL}/users/signin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials)
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Login failed. Please try again.');
  }

  return await response.json();
};

// Get user profile data
export const getUserProfile = async (token) => {
  const response = await fetch(`${API_BASE_URL}/users/profile-data`, {
    method: 'GET',
    headers: {
      'token': token,
      'Content-Type': 'application/json',
    }
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to fetch user profile.');
  }

  return await response.json();
};