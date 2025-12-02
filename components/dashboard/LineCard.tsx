'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { StatusBadge, StatusDot } from '@/components/ui/StatusBadge';
import { ProductionLine } from '@/context/MberaTexContext';
import { getEfficiencyStatus } from '@/lib/calculations';
import { Users, AlertTriangle } from 'lucide-react';

interface LineCardProps {
  line: ProductionLine;
}

export function LineCard({ line }: LineCardProps) {
  const status = getEfficiencyStatus(line.efficiency);
  const outputPercentage = (line.output / line.target) * 100;
  
  return (
    <Card status={status} className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StatusDot status={status} />
            <CardTitle>{line.name}</CardTitle>
          </div>
          <StatusBadge status={status} size="sm">
            {status === 'success' ? 'Optimal' : status === 'warning' ? 'Warning' : 'Critical'}
          </StatusBadge>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {/* Efficiency Gauge */}
          <div className="flex items-center justify-center">
            <CircularProgress
              value={line.efficiency}
              status={status}
              size={140}
              strokeWidth={10}
            />
          </div>
          
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Output vs Target</p>
              <p className="text-lg font-bold">
                {line.output} / {line.target}
              </p>
              <div className="w-full bg-border rounded-full h-2 mt-1">
                <div
                  className={`h-2 rounded-full transition-all ${
                    status === 'success'
                      ? 'bg-success'
                      : status === 'warning'
                      ? 'bg-warning'
                      : 'bg-critical'
                  }`}
                  style={{ width: `${Math.min(outputPercentage, 100)}%` }}
                />
              </div>
            </div>
            
            <div>
              <p className="text-xs text-muted-foreground mb-1">Current Style</p>
              <p className="text-sm font-semibold text-foreground break-all">
                {line.currentStyle}
              </p>
            </div>
          </div>
          
          {/* Bottom Row */}
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {line.activeOperators} operators
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <AlertTriangle
                className={`w-4 h-4 ${
                  line.defectRate > 3 ? 'text-critical' : 'text-warning'
                }`}
              />
              <span className="text-sm font-medium">
                {line.defectRate.toFixed(1)}% defects
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

