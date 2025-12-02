import React from 'react';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'success' | 'warning' | 'critical' | 'info' | 'default';
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function StatusBadge({ status, children, className, size = 'md' }: StatusBadgeProps) {
  const statusStyles = {
    success: 'bg-success text-white',
    warning: 'bg-warning text-white',
    critical: 'bg-critical text-white',
    info: 'bg-primary text-white',
    default: 'bg-muted text-foreground',
  };
  
  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };
  
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        statusStyles[status],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
}

interface StatusDotProps {
  status: 'success' | 'warning' | 'critical' | 'info' | 'default';
  className?: string;
}

export function StatusDot({ status, className }: StatusDotProps) {
  const statusColors = {
    success: 'bg-success',
    warning: 'bg-warning',
    critical: 'bg-critical',
    info: 'bg-primary',
    default: 'bg-muted',
  };
  
  return (
    <span
      className={cn(
        'inline-block w-2 h-2 rounded-full',
        statusColors[status],
        className
      )}
    />
  );
}

