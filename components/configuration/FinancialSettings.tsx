'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { useMberaTex } from '@/context/MberaTexContext';
import { Save, DollarSign } from 'lucide-react';

export function FinancialSettings() {
  const { state, dispatch } = useMberaTex();
  const { financialSettings } = state;
  
  const [formData, setFormData] = useState(financialSettings);
  const [saved, setSaved] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'UPDATE_FINANCIAL_SETTINGS', payload: formData });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  
  const handleChange = (field: string, value: string | number) => {
    setFormData({ ...formData, [field]: value });
  };
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-primary" />
          <CardTitle>Financial Settings</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Cost per Minute (DH)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.costPerMinute}
                onChange={(e) => handleChange('costPerMinute', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Currency
              </label>
              <select
                value={formData.currency}
                onChange={(e) => handleChange('currency', e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="DH">Dirham (DH)</option>
                <option value="EUR">Euro (€)</option>
                <option value="USD">Dollar ($)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Shift Hours
              </label>
              <input
                type="number"
                step="0.5"
                value={formData.shiftHours}
                onChange={(e) => handleChange('shiftHours', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Overhead Rate (%)
              </label>
              <input
                type="number"
                step="1"
                value={formData.overheadRate}
                onChange={(e) => handleChange('overheadRate', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Working Days per Month
              </label>
              <input
                type="number"
                value={formData.workingDaysPerMonth}
                onChange={(e) => handleChange('workingDaysPerMonth', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Settings
            </button>
            {saved && (
              <span className="text-sm text-success font-medium">
                ✓ Settings saved successfully
              </span>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

