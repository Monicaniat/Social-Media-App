import { Navigate } from 'react-router-dom';
import { isAuthenticated, isTokenExpired, getAuthToken } from '../utils/auth';

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const token = getAuthToken();
  const authenticated = isAuthenticated();
  const tokenExpired = isTokenExpired(token);

  // If not authenticated or token is expired, redirect to login
  if (!authenticated || tokenExpired) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated and token is valid, render the protected component
  return children;
};

export default ProtectedRoute;