'use client';

import React from 'react';
import { GlobalKPIHeader } from '@/components/dashboard/GlobalKPIHeader';
import { LineCard } from '@/components/dashboard/LineCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { useMberaTex } from '@/context/MberaTexContext';

export default function DashboardPage() {
  const { state } = useMberaTex();
  const { productionLines } = state;
  
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Command Center</h1>
        <p className="text-muted-foreground mt-1">
          Real-time production monitoring and factory performance
        </p>
      </div>
      
      {/* Global KPIs */}
      <GlobalKPIHeader />
      
      {/* Production Lines Grid */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Production Lines</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {productionLines.map((line) => (
            <LineCard key={line.id} line={line} />
          ))}
        </div>
      </div>
      
      {/* Quick Actions */}
      <QuickActions />
    </div>
  );
}

