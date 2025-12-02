import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricDisplayProps {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  className?: string;
  valueClassName?: string;
  icon?: React.ReactNode;
}

export function MetricDisplay({
  label,
  value,
  trend,
  trendValue,
  className,
  valueClassName,
  icon,
}: MetricDisplayProps) {
  const trendIcons = {
    up: <TrendingUp className="w-4 h-4 text-success" />,
    down: <TrendingDown className="w-4 h-4 text-critical" />,
    neutral: <Minus className="w-4 h-4 text-muted" />,
  };
  
  const trendColors = {
    up: 'text-success',
    down: 'text-critical',
    neutral: 'text-muted',
  };
  
  return (
    <div className={cn('space-y-1', className)}>
      <div className="flex items-center gap-2">
        {icon && <div className="text-muted-foreground">{icon}</div>}
        <p className="text-sm text-muted-foreground font-medium">{label}</p>
      </div>
      <div className="flex items-baseline gap-2">
        <p className={cn('text-3xl font-bold text-foreground', valueClassName)}>
          {value}
        </p>
        {trend && (
          <div className={cn('flex items-center gap-1 text-sm', trendColors[trend])}>
            {trendIcons[trend]}
            {trendValue && <span>{trendValue}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

