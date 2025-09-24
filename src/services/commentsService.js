// API endpoints for comments
const API_BASE_URL = 'https://linked-posts.routemisr.com';

// Get comments for a specific post
export const getPostComments = async (token, postId) => {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
    method: 'GET',
    headers: {
      'token': token,
      'Content-Type': 'application/json',
    }
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to fetch comments.');
  }

  return await response.json();
};

// Create a new comment
export const createComment = async (token, postId, commentData) => {
  const response = await fetch(`${API_BASE_URL}/comments`, {
    method: 'POST',
    headers: {
      'token': token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      content: commentData.content,
      post: postId
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to create comment.');
  }

  return await response.json();
};

// Update a comment
export const updateComment = async (token, commentId, commentData) => {
  const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
    method: 'PUT',
    headers: {
      'token': token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      content: commentData.content
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to update comment.');
  }

  return await response.json();
};

// Delete a comment
export const deleteComment = async (token, commentId) => {
  const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
    method: 'DELETE',
    headers: {
      'token': token,
      'Content-Type': 'application/json',
    }
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to delete comment.');
  }

  return await response.json();
};