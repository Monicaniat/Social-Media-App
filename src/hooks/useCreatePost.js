import { useState } from 'react';
import { createPost } from '../services/postsService';
import { getAuthToken } from '../utils/auth';

// Custom hook for creating posts
export const useCreatePost = (onPostCreated) => {
  const [postData, setPostData] = useState({
    body: '',
    image: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPostData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear messages when user starts typing
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!validTypes.includes(file.type)) {
        setError('Please select a valid image file (JPEG, PNG, or GIF)');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }

      setPostData(prev => ({
        ...prev,
        image: file
      }));
      
      if (error) setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Reset messages
    setError('');
    setSuccess('');
    
    // Validate post content
    if (!postData.body.trim() && !postData.image) {
      setError('Please add some text or an image to your post');
      return;
    }

    if (postData.body.trim().length > 1000) {
      setError('Post text should be less than 1000 characters');
      return;
    }

    setLoading(true);

    try {
      const token = getAuthToken();
      if (!token) {
        throw new Error('Authentication token not found');
      }

      await createPost(token, postData);
      
      setSuccess('Post created successfully!');
      
      // Reset form
      setPostData({
        body: '',
        image: null
      });
      
      // Clear file input
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) {
        fileInput.value = '';
      }
      
      // Callback to refresh posts
      if (onPostCreated) {
        onPostCreated();
      }
      
    } catch (err) {
      console.error('Create post error:', err);
      setError(err.message || 'Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setPostData({
      body: '',
      image: null
    });
    setError('');
    setSuccess('');
    
    // Clear file input
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const removeImage = () => {
    setPostData(prev => ({
      ...prev,
      image: null
    }));
    
    // Clear file input
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  return {
    postData,
    loading,
    error,
    success,
    handleInputChange,
    handleImageChange,
    handleSubmit,
    resetForm,
    removeImage
  };
};