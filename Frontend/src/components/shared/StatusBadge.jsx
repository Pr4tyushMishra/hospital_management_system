import React from 'react';
import Badge from '../ui/Badge';
import { formatStatus } from '../../utils/formatters';

export const StatusBadge = ({ status = 'pending', label = null }) => {
  const cleanStatus = String(status).toLowerCase();
  const displayLabel = label || formatStatus(cleanStatus);

  return <Badge variant={cleanStatus}>{displayLabel}</Badge>;
};

export default StatusBadge;
