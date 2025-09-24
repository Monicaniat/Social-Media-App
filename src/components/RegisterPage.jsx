import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, UserPlus, ArrowLeft } from 'lucide-react';
import { useRegistration } from '../hooks/useRegistration';
import { FormInput, FormSelect, Alert, SubmitButton } from './ui/FormComponents';

const RegisterPage = () => {
  const navigate = useNavigate();
  const {
    formData,
    loading,
    error,
    success,
    handleInputChange,
    handleSubmit
  } = useRegistration(navigate);

  // Gender options for the select dropdown
  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl w-full max-w-md shadow-xl border border-white/20">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Join Route Social
          </h1>
          <p className="text-gray-600">Create your account and start connecting</p>
        </div>
        
        {error && <Alert type="error" message={error} />}
        {success && <Alert type="success" message={success} />}

        <form onSubmit={handleSubmit}>
          <FormInput
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Full Name"
            disabled={loading}
          />

          <FormInput
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Email"
            disabled={loading}
          />

          <FormInput
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Password"
            disabled={loading}
          />

          <FormInput
            type="password"
            name="rePassword"
            value={formData.rePassword}
            onChange={handleInputChange}
            placeholder="Confirm Password"
            disabled={loading}
          />

          <FormInput
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleInputChange}
            disabled={loading}
          />

          <FormSelect
            name="gender"
            value={formData.gender}
            onChange={handleInputChange}
            options={genderOptions}
            placeholder="Select Gender"
            disabled={loading}
          />

          <SubmitButton loading={loading}>
            Sign Up
          </SubmitButton>
        </form>

        {/* Footer Links */}
        <div className="text-center mt-6 space-y-4">
          <p className="text-gray-600">
            Already have an account?{' '}
            <Link 
              to="/login" 
              className="font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              Login
            </Link>
          </p>
          
          <Link 
            to="/" 
            className="group inline-flex items-center space-x-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;