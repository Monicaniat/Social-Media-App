// Form validation utilities
export const validateForm = (formData) => {
  const errors = {};

  // Required fields validation
  const requiredFields = ['name', 'email', 'password', 'rePassword', 'dateOfBirth', 'gender'];
  requiredFields.forEach(field => {
    if (!formData[field] || formData[field].trim() === '') {
      errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
    }
  });

  // Email validation
  if (formData.email && !isValidEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Password validation
  if (formData.password && formData.password.length < 6) {
    errors.password = 'Password must be at least 6 characters long';
  }

  // Password confirmation validation
  if (formData.password && formData.rePassword && formData.password !== formData.rePassword) {
    errors.rePassword = 'Passwords do not match';
  }

  // Date of birth validation
  if (formData.dateOfBirth && !isValidAge(formData.dateOfBirth)) {
    errors.dateOfBirth = 'You must be at least 13 years old';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Email format validation
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Age validation (must be at least 13 years old)
const isValidAge = (dateOfBirth) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    return age - 1 >= 13;
  }
  
  return age >= 13;
};

// Get first validation error message
export const getFirstError = (errors) => {
  const errorKeys = Object.keys(errors);
  return errorKeys.length > 0 ? errors[errorKeys[0]] : '';
};