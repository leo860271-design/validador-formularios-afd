import React from 'react';
import type { ValidationStatus } from '../../core/types';

interface FieldStatusBadgeProps {
  status: ValidationStatus;
  label: string;
}

export const FieldStatusBadge: React.FC<FieldStatusBadgeProps> = ({ status, label }) => {
  return (
    <span className={`status-badge status-${status}`} role="status">
      {label}
    </span>
  );
};
