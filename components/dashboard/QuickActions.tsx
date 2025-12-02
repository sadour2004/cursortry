'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { FileText, BarChart3, DollarSign, Settings, ArrowRight } from 'lucide-react';

const quickActions = [
  {
    title: 'Create New Gamme',
    description: 'Build operation sequence',
    href: '/gamme',
    icon: FileText,
    color: 'text-primary',
  },
  {
    title: 'Balance Line',
    description: 'Optimize operator distribution',
    href: '/balancing',
    icon: BarChart3,
    color: 'text-success',
  },
  {
    title: 'Calculate Costing',
    description: 'Analyze garment profitability',
    href: '/costing',
    icon: DollarSign,
    color: 'text-warning',
  },
  {
    title: 'Settings',
    description: 'Configure system',
    href: '/configuration',
    icon: Settings,
    color: 'text-secondary',
  },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            
            return (
              <Link
                key={action.href}
                href={action.href}
                className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all group"
              >
                <div className={`${action.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground">{action.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{action.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

