'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { DataTable, Column } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useMberaTex, MaterialItem } from '@/context/MberaTexContext';
import { calculateCosting, formatCurrency, formatPercentage } from '@/lib/calculations';
import { DollarSign, Plus, Trash2, TrendingUp, Calculator } from 'lucide-react';

export default function CostingPage() {
  const { state } = useMberaTex();
  const { gammes, financialSettings } = state;
  
  const [selectedGammeId, setSelectedGammeId] = useState(gammes[0]?.id || '');
  const [materials, setMaterials] = useState<MaterialItem[]>([]);
  const [salePrice, setSalePrice] = useState(0);
  const [showMaterialForm, setShowMaterialForm] = useState(false);
  
  const selectedGamme = gammes.find(g => g.id === selectedGammeId);
  const laborCost = selectedGamme?.laborCost || 0;
  
  // Calculate totals
  const totalMaterialCost = materials.reduce((sum, m) => sum + m.totalCost, 0);
  
  const costingResult = useMemo(() => {
    return calculateCosting(
      laborCost,
      totalMaterialCost,
      financialSettings.overheadRate,
      salePrice
    );
  }, [laborCost, totalMaterialCost, financialSettings.overheadRate, salePrice]);
  
  const handleAddMaterial = (material: MaterialItem) => {
    setMaterials([...materials, material]);
    setShowMaterialForm(false);
  };
  
  const handleDeleteMaterial = (id: string) => {
    setMaterials(materials.filter(m => m.id !== id));
  };
  
  const columns: Column<MaterialItem>[] = [
    { key: 'name', header: 'Material', sortable: true },
    { 
      key: 'quantity', 
      header: 'Quantity', 
      sortable: true,
      accessor: (m) => `${m.quantity} ${m.unit}`
    },
    { 
      key: 'costPerUnit', 
      header: 'Cost/Unit', 
      sortable: true,
      accessor: (m) => formatCurrency(m.costPerUnit)
    },
    { 
      key: 'totalCost', 
      header: 'Total', 
      sortable: true,
      accessor: (m) => formatCurrency(m.totalCost)
    },
    {
      key: 'actions',
      header: 'Actions',
      accessor: (material) => (
        <button
          onClick={() => handleDeleteMaterial(material.id)}
          className="p-1 text-critical hover:bg-critical/10 rounded"
          title="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      ),
    },
  ];
  
  const profitabilityStatus = costingResult.marginPercentage >= 30 ? 'success' :
                              costingResult.marginPercentage >= 15 ? 'warning' : 'critical';
  
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dynamic Costing (Fiche de Revient)</h1>
        <p className="text-muted-foreground mt-1">
          Calculate garment costs, margins, and profitability
        </p>
      </div>
      
      {/* Gamme Selection */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-primary" />
            <CardTitle>Select Gamme</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Gamme *
              </label>
              <select
                value={selectedGammeId}
                onChange={(e) => setSelectedGammeId(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {gammes.map((gamme) => (
                  <option key={gamme.id} value={gamme.id}>
                    {gamme.name} - {gamme.styleRef}
                  </option>
                ))}
              </select>
            </div>
            
            {selectedGamme && (
              <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Labor Cost (from Gamme)</p>
                <p className="text-2xl font-bold text-primary">
                  {formatCurrency(laborCost)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Based on {selectedGamme.totalSMV.toFixed(2)} SMV @ {formatCurrency(financialSettings.costPerMinute)}/min
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Bill of Materials */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Bill of Materials</CardTitle>
            <button
              onClick={() => setShowMaterialForm(true)}
              className="px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Material
            </button>
          </div>
        </CardHeader>
        <CardContent>
          {materials.length > 0 ? (
            <>
              <DataTable data={materials} columns={columns} />
              <div className="mt-4 p-4 bg-muted/20 rounded-lg flex items-center justify-between">
                <span className="font-semibold text-foreground">Total Material Cost</span>
                <span className="text-2xl font-bold text-primary">
                  {formatCurrency(totalMaterialCost)}
                </span>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <DollarSign className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No materials added yet</p>
              <p className="text-sm">Add fabric, trims, and packaging materials</p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Sale Price */}
      <Card>
        <CardHeader>
          <CardTitle>Sale Price</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="max-w-md">
            <label className="block text-sm font-medium text-foreground mb-1">
              Target Sale Price
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                step="0.01"
                value={salePrice}
                onChange={(e) => setSalePrice(parseFloat(e.target.value) || 0)}
                placeholder="Enter sale price"
                className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <span className="px-4 py-2 bg-muted rounded-lg text-foreground font-medium">
                {financialSettings.currency}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Costing Summary */}
      {salePrice > 0 && (
        <>
          <Card status={profitabilityStatus}>
            <CardHeader>
              <CardTitle>Cost Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Cost Items */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-foreground">Direct Labor Cost</span>
                    <span className="font-semibold">{formatCurrency(laborCost)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-foreground">Material Cost</span>
                    <span className="font-semibold">{formatCurrency(totalMaterialCost)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-foreground font-semibold">Prime Cost</span>
                    <span className="font-semibold text-primary">{formatCurrency(costingResult.primeCost)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-foreground">
                      Overhead ({financialSettings.overheadRate}%)
                    </span>
                    <span className="font-semibold">{formatCurrency(costingResult.overhead)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 bg-muted/20 px-4 rounded-lg">
                    <span className="text-foreground font-bold text-lg">Total Cost</span>
                    <span className="font-bold text-2xl text-foreground">
                      {formatCurrency(costingResult.totalCost)}
                    </span>
                  </div>
                </div>
                
                {/* Profitability Analysis */}
                <div className="mt-6 p-6 bg-gradient-to-br from-primary/10 to-success/10 rounded-lg border border-primary/20">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Sale Price</p>
                      <p className="text-2xl font-bold text-foreground">
                        {formatCurrency(salePrice)}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Net Margin</p>
                      <div className="flex items-center gap-2">
                        <p className={`text-2xl font-bold ${
                          costingResult.netMargin > 0 ? 'text-success' : 'text-critical'
                        }`}>
                          {formatCurrency(costingResult.netMargin)}
                        </p>
                        {costingResult.netMargin > 0 ? (
                          <TrendingUp className="w-6 h-6 text-success" />
                        ) : (
                          <TrendingUp className="w-6 h-6 text-critical rotate-180" />
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Margin %</p>
                      <div className="flex items-center gap-2">
                        <p className={`text-2xl font-bold ${
                          costingResult.marginPercentage >= 30 ? 'text-success' :
                          costingResult.marginPercentage >= 15 ? 'text-warning' : 'text-critical'
                        }`}>
                          {formatPercentage(costingResult.marginPercentage, 1)}
                        </p>
                        <StatusBadge status={profitabilityStatus} size="sm">
                          {profitabilityStatus === 'success' ? 'Excellent' :
                           profitabilityStatus === 'warning' ? 'Acceptable' : 'Low'}
                        </StatusBadge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-primary/20">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Break-Even Price</span>
                      <span className="font-semibold text-foreground">
                        {formatCurrency(costingResult.breakEven)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Profitability Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {costingResult.marginPercentage < 15 && (
                  <div className="p-4 bg-critical-bg border border-critical/20 rounded-lg">
                    <p className="font-semibold text-critical mb-1">⚠️ Low Margin Alert</p>
                    <p className="text-sm text-foreground">
                      Current margin is {formatPercentage(costingResult.marginPercentage, 1)}. 
                      Consider increasing sale price or reducing costs to improve profitability.
                    </p>
                  </div>
                )}
                
                {costingResult.marginPercentage >= 15 && costingResult.marginPercentage < 30 && (
                  <div className="p-4 bg-warning-bg border border-warning/20 rounded-lg">
                    <p className="font-semibold text-warning mb-1">⚡ Acceptable Margin</p>
                    <p className="text-sm text-foreground">
                      Margin of {formatPercentage(costingResult.marginPercentage, 1)} is acceptable. 
                      Look for opportunities to optimize costs for better profitability.
                    </p>
                  </div>
                )}
                
                {costingResult.marginPercentage >= 30 && (
                  <div className="p-4 bg-success-bg border border-success/20 rounded-lg">
                    <p className="font-semibold text-success mb-1">✓ Excellent Margin</p>
                    <p className="text-sm text-foreground">
                      Margin of {formatPercentage(costingResult.marginPercentage, 1)} is excellent. 
                      This product offers strong profitability.
                    </p>
                  </div>
                )}
                
                <div className="p-4 bg-muted/20 rounded-lg">
                  <p className="font-semibold text-foreground mb-2">Cost Distribution</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Labor:</span>
                      <span className="font-medium">
                        {formatPercentage((laborCost / costingResult.totalCost) * 100, 1)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Materials:</span>
                      <span className="font-medium">
                        {formatPercentage((totalMaterialCost / costingResult.totalCost) * 100, 1)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Overhead:</span>
                      <span className="font-medium">
                        {formatPercentage((costingResult.overhead / costingResult.totalCost) * 100, 1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
      
      {!selectedGamme && gammes.length === 0 && (
        <Card>
          <CardContent>
            <div className="text-center py-12">
              <Calculator className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No Gammes Available</h3>
              <p className="text-muted-foreground mb-4">
                Create a Gamme first to calculate costing
              </p>
              <a 
                href="/gamme"
                className="inline-block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
              >
                Create Gamme
              </a>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Material Form Modal */}
      {showMaterialForm && (
        <MaterialForm
          onClose={() => setShowMaterialForm(false)}
          onSave={handleAddMaterial}
        />
      )}
    </div>
  );
}

interface MaterialFormProps {
  onClose: () => void;
  onSave: (material: MaterialItem) => void;
}

function MaterialForm({ onClose, onSave }: MaterialFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    quantity: 0,
    unit: 'meter',
    costPerUnit: 0,
  });
  
  const totalCost = formData.quantity * formData.costPerUnit;
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const material: MaterialItem = {
      id: `MAT-${Date.now()}`,
      ...formData,
      totalCost,
    };
    
    onSave(material);
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card-bg rounded-lg p-6 max-w-md w-full">
        <h3 className="text-xl font-semibold mb-4">Add Material</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Material Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Cotton Fabric, Buttons, Thread"
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Quantity *</label>
              <input
                type="number"
                step="0.01"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Unit *</label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="meter">Meter</option>
                <option value="kg">Kilogram</option>
                <option value="piece">Piece</option>
                <option value="set">Set</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Cost per Unit *</label>
            <input
              type="number"
              step="0.01"
              value={formData.costPerUnit}
              onChange={(e) => setFormData({ ...formData, costPerUnit: parseFloat(e.target.value) || 0 })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div className="p-4 bg-primary/10 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Total Cost</p>
            <p className="text-2xl font-bold text-primary">
              {totalCost.toFixed(2)} DH
            </p>
          </div>
          
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
            >
              Add Material
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted/10 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

