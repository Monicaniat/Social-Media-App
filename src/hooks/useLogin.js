import { useState } from 'react';
import { loginUser } from '../services/authService';
import { refreshUserData } from '../utils/auth';

// Custom hook for login logic
export const useLogin = (navigate) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear errors when user starts typing
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Reset messages
    setError('');
    setSuccess('');
    
    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const response = await loginUser({
        email: formData.email,
        password: formData.password
      });
      
      console.log('Login response:', response); // Debug log
      
      // Store token in localStorage
      if (response.token) {
        localStorage.setItem('authToken', response.token);
        
        try {
          // Fetch fresh user data from profile API
          await refreshUserData();
        } catch (profileError) {
          console.error('Failed to fetch profile data:', profileError);
          // Fallback: store basic user data from login response
          const userData = {
            name: response.user?.name || response.name || formData.email.split('@')[0],
            email: response.user?.email || response.email || formData.email,
            id: response.user?.id || response.id || null
          };
          localStorage.setItem('userData', JSON.stringify(userData));
        }
      }
      
      setSuccess('Login successful! Redirecting...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
      
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    loading,
    error,
    success,
    handleInputChange,
    handleSubmit
  };
};