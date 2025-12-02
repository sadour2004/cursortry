'use client';

import React from 'react';
import { FinancialSettings } from '@/components/configuration/FinancialSettings';
import { MachineLibrary } from '@/components/configuration/MachineLibrary';
import { OperatorDatabase } from '@/components/configuration/OperatorDatabase';

export default function ConfigurationPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Global Configuration</h1>
        <p className="text-muted-foreground mt-1">
          Manage financial settings, machine library, and operator database
        </p>
      </div>
      
      {/* Financial Settings */}
      <FinancialSettings />
      
      {/* Machine Library */}
      <MachineLibrary />
      
      {/* Operator Database */}
      <OperatorDatabase />
    </div>
  );
}

