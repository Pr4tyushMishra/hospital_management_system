import React from 'react';

export const Badge = ({
  children,
  variant = 'pending', // pending | confirmed | completed | cancelled | paid | unpaid | partial | active | inactive | super_admin | admin | patient
  className = '',
  style = {},
}) => {
  const variantClass = `badge-${variant}`;

  return (
    <span className={`badge ${variantClass} ${className}`} style={style}>
      {children}
    </span>
  );
};

export default Badge;
