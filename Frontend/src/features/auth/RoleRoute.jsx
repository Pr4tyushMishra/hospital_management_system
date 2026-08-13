import React from 'react';
import useAuth from '../../hooks/useAuth';
import UnauthorizedPage from './UnauthorizedPage';

export const RoleRoute = ({ allowedRoles = [], children }) => {
  const { user } = useAuth();

  if (!user) {
    return <UnauthorizedPage />;
  }

  const hasRole = allowedRoles.includes(user.role);

  if (!hasRole) {
    return <UnauthorizedPage requiredRoles={allowedRoles} userRole={user.role} />;
  }

  return children;
};

export default RoleRoute;
