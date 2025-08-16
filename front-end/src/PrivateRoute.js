import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from './Context/authContext.js'

const PrivateRoute = ({ children, requiredRole }) => {
  const { authState } = useContext(AuthContext);

 
  if (!authState.isAuthenticated) {
    return <Navigate to="/" />;
  }

  // Check if the user has the required role
  if (requiredRole && authState.user.role !== requiredRole) {
    return <Navigate to="/" />; // Redirect to home if the user doesn't have the required role
  }

  return children; // Allow access if the user is authenticated and has the correct role
};

export default PrivateRoute;
