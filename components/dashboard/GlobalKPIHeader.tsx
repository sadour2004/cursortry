'use client';

import React from 'react';
import { Package, TrendingUp, Activity, Cpu } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { MetricDisplay } from '@/components/ui/MetricDisplay';
import { useGlobalKPIs } from '@/context/MberaTexContext';
import { formatCurrency, formatPercentage } from '@/lib/calculations';

export function GlobalKPIHeader() {
  const { totalOutput, totalTarget, activeMachines, overallEfficiency, estimatedProfit } = useGlobalKPIs();
  
  const outputPercentage = totalTarget > 0 ? (totalOutput / totalTarget) * 100 : 0;
  const outputTrend = outputPercentage >= 100 ? 'up' : outputPercentage >= 80 ? 'neutral' : 'down';
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardContent>
          <MetricDisplay
            label="Daily Output"
            value={`${totalOutput} / ${totalTarget}`}
            trend={outputTrend}
            trendValue={formatPercentage(outputPercentage, 0)}
            icon={<Package className="w-5 h-5" />}
          />
        </CardContent>
      </Card>
      
      <Card>
        <CardContent>
          <MetricDisplay
            label="Net Profit Estimate"
            value={formatCurrency(estimatedProfit)}
            trend="up"
            icon={<TrendingUp className="w-5 h-5" />}
          />
        </CardContent>
      </Card>
      
      <Card>
        <CardContent>
          <MetricDisplay
            label="Active Operators"
            value={activeMachines}
            icon={<Activity className="w-5 h-5" />}
          />
        </CardContent>
      </Card>
      
      <Card>
        <CardContent>
          <MetricDisplay
            label="Overall Efficiency (OEE)"
            value={formatPercentage(overallEfficiency, 1)}
            trend={overallEfficiency >= 85 ? 'up' : overallEfficiency >= 60 ? 'neutral' : 'down'}
            icon={<Cpu className="w-5 h-5" />}
          />
        </CardContent>
      </Card>
    </div>
  );
}

