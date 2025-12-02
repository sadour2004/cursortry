'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface CircularProgressProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  status?: 'success' | 'warning' | 'critical';
  showValue?: boolean;
  className?: string;
}

export function CircularProgress({
  value,
  size = 120,
  strokeWidth = 8,
  status,
  showValue = true,
  className,
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  
  // Auto-determine status based on value if not provided
  const effectiveStatus = status || getStatusFromValue(value);
  
  const statusColors = {
    success: 'stroke-success',
    warning: 'stroke-warning',
    critical: 'stroke-critical',
  };
  
  const statusTextColors = {
    success: 'text-success',
    warning: 'text-warning',
    critical: 'text-critical',
  };
  
  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="text-border"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={cn('transition-all duration-500', statusColors[effectiveStatus])}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn('text-2xl font-bold', statusTextColors[effectiveStatus])}>
            {Math.round(value)}%
          </span>
        </div>
      )}
    </div>
  );
}

function getStatusFromValue(value: number): 'success' | 'warning' | 'critical' {
  if (value >= 85) return 'success';
  if (value >= 60) return 'warning';
  return 'critical';
}

