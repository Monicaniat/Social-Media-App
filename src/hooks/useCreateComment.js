import { useState } from 'react';
import { createComment } from '../services/commentsService';
import { getAuthToken } from '../utils/auth';

export const useCreateComment = (postId, onCommentCreated) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const submitComment = async (e) => {
    if (e) e.preventDefault();
    
    if (!content.trim()) {
      setError('Comment cannot be empty.');
      return false;
    }

    if (content.length > 500) {
      setError('Comment must be less than 500 characters.');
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

      await createComment(token, postId, { content });
      
      setSuccess('Comment added!');
      setContent('');
      
      // Refresh comments after creation
      if (onCommentCreated) {
        setTimeout(onCommentCreated, 500); // Small delay to ensure API processes
      }
      
      setTimeout(() => setSuccess(''), 2000);
      return true;
      
    } catch (err) {
      console.error('Create comment error:', err);
      setError(err.message || 'Failed to add comment.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setContent('');
    setError('');
    setSuccess('');
  };

  return {
    content,
    setContent,
    loading,
    error,
    success,
    submitComment,
    resetForm
  };
};