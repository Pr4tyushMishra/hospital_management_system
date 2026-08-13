import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

/**
 * GuestRoute — Inverse of ProtectedRoute.
 *
 * If a user is ALREADY authenticated, accessing /login or /register
 * is a security vulnerability: browser back/forward can restore a
 * previous user's session without re-entering credentials.
 *
 * This guard prevents that entirely by immediately redirecting any
 * authenticated user away to their role-appropriate dashboard.
 * The redirect uses `replace: true` so the auth page is removed
 * from the browser history stack — back/forward can never return to it.
 */
const GuestRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated && user) {
    // Redirect to the user's home dashboard based on role
    // Replace the history entry so the login page is not in the back-stack
    if (user.role === 'super_admin') {
      return <Navigate to="/super-admin" replace />;
    }
    if (user.role === 'admin') {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/patient" replace />;
  }

  return children;
};

export default GuestRoute;
