import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  status?: 'success' | 'warning' | 'critical' | 'default';
  onClick?: () => void;
}

export function Card({ children, className, status = 'default', onClick }: CardProps) {
  const statusBorders = {
    success: 'status-border-success',
    warning: 'status-border-warning',
    critical: 'status-border-critical',
    default: '',
  };
  
  return (
    <div
      className={cn(
        'card-industrial p-4',
        statusBorders[status],
        onClick && 'cursor-pointer hover:shadow-md transition-shadow',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn('mb-3', className)}>
      {children}
    </div>
  );
}

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={cn('text-lg font-semibold text-foreground', className)}>
      {children}
    </h3>
  );
}

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return (
    <div className={cn('space-y-3', className)}>
      {children}
    </div>
  );
}

