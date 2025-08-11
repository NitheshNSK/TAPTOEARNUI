import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../stores/useAuthStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, token } = useAuthStore();
  const location = useLocation();

  // Check both Zustand state and localStorage for authentication
  const isLoggedIn = isAuthenticated && token && localStorage.getItem('token');

  if (!isLoggedIn) {
    // Redirect to login page (SplashLoader acts as login page)
    // Save the attempted location so we can redirect back after login
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
