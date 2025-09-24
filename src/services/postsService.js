// API endpoints and configuration for posts
const API_BASE_URL = 'https://linked-posts.routemisr.com';

// Get all posts (sorted by latest first)
export const getAllPosts = async (token, limit = 50) => {
  const response = await fetch(`${API_BASE_URL}/posts?limit=${limit}&sort=-createdAt`, {
    method: 'GET',
    headers: {
      'token': token,
      'Content-Type': 'application/json',
    }
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to fetch posts.');
  }

  return await response.json();
};

// Get user posts
export const getUserPosts = async (token, userId, limit = 20) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}/posts?limit=${limit}`, {
    method: 'GET',
    headers: {
      'token': token,
      'Content-Type': 'application/json',
    }
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to fetch user posts.');
  }

  return await response.json();
};

// Create a new post
export const createPost = async (token, postData) => {
  const formData = new FormData();
  
  // Add text content
  if (postData.body) {
    formData.append('body', postData.body);
  }
  
  // Add image if provided
  if (postData.image) {
    formData.append('image', postData.image);
  }

  const response = await fetch(`${API_BASE_URL}/posts`, {
    method: 'POST',
    headers: {
      'token': token,
      // Don't set Content-Type header, let browser set it for FormData
    },
    body: formData
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to create post.');
  }

  return await response.json();
};

// Update a post
export const updatePost = async (token, postId, postData) => {
  const formData = new FormData();
  
  if (postData.body) {
    formData.append('body', postData.body);
  }
  
  if (postData.image) {
    formData.append('image', postData.image);
  }

  const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
    method: 'PUT',
    headers: {
      'token': token,
    },
    body: formData
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to update post.');
  }

  return await response.json();
};

// Delete a post
export const deletePost = async (token, postId) => {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
    method: 'DELETE',
    headers: {
      'token': token,
      'Content-Type': 'application/json',
    }
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to delete post.');
  }

  return await response.json();
};