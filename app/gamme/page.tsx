'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { DataTable, Column } from '@/components/ui/DataTable';
import { useMberaTex, Operation, Gamme } from '@/context/MberaTexContext';
import { calculateSMVWithMachine, calculateTotalSMV, formatCurrency } from '@/lib/calculations';
import { Plus, Save, Trash2, FileText, GripVertical } from 'lucide-react';

export default function GammePage() {
  const { state, dispatch } = useMberaTex();
  const { machines, financialSettings, gammes, activeGammeId } = state;
  
  const [gammeName, setGammeName] = useState('');
  const [styleRef, setStyleRef] = useState('');
  const [operations, setOperations] = useState<Operation[]>([]);
  const [showOperationForm, setShowOperationForm] = useState(false);
  const [editingOperation, setEditingOperation] = useState<Operation | null>(null);
  
  const totalSMV = calculateTotalSMV(operations);
  const laborCost = totalSMV * financialSettings.costPerMinute;
  
  const handleSaveGamme = () => {
    if (!gammeName || !styleRef || operations.length === 0) {
      alert('Please fill in all required fields and add at least one operation');
      return;
    }
    
    const newGamme: Gamme = {
      id: `GAMME-${Date.now()}`,
      name: gammeName,
      styleRef,
      operations,
      totalSMV,
      laborCost,
      createdAt: new Date(),
    };
    
    dispatch({ type: 'ADD_GAMME', payload: newGamme });
    dispatch({ type: 'SET_ACTIVE_GAMME', payload: newGamme.id });
    
    // Reset form
    setGammeName('');
    setStyleRef('');
    setOperations([]);
    
    alert('Gamme saved successfully!');
  };
  
  const handleDeleteOperation = (id: string) => {
    setOperations(operations.filter(op => op.id !== id));
  };
  
  const handleAddOperation = (operation: Operation) => {
    if (editingOperation) {
      setOperations(operations.map(op => op.id === operation.id ? operation : op));
    } else {
      setOperations([...operations, operation]);
    }
    setShowOperationForm(false);
    setEditingOperation(null);
  };
  
  const columns: Column<Operation>[] = [
    { key: 'order', header: '#', sortable: true, className: 'w-12' },
    { key: 'name', header: 'Operation', sortable: true },
    { key: 'seamLength', header: 'Seam (cm)', sortable: true },
    { 
      key: 'machineCode', 
      header: 'Machine', 
      sortable: true,
      accessor: (op) => {
        const machine = machines.find(m => m.code === op.machineCode);
        return machine ? `${machine.code} - ${machine.name}` : op.machineCode;
      }
    },
    { key: 'smv', header: 'SMV (min)', sortable: true, accessor: (op) => op.smv.toFixed(2) },
    {
      key: 'actions',
      header: 'Actions',
      accessor: (op) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleDeleteOperation(op.id)}
            className="p-1 text-critical hover:bg-critical/10 rounded"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];
  
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Intelligent Gamme Builder</h1>
        <p className="text-muted-foreground mt-1">
          Create operation sequences with automatic SMV calculation
        </p>
      </div>
      
      {/* Gamme Info Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            <CardTitle>Gamme Information</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Gamme Name *
              </label>
              <input
                type="text"
                value={gammeName}
                onChange={(e) => setGammeName(e.target.value)}
                placeholder="e.g., T-Shirt Polo Standard"
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Style Reference *
              </label>
              <input
                type="text"
                value={styleRef}
                onChange={(e) => setStyleRef(e.target.value)}
                placeholder="e.g., T-SHIRT-POLO-001"
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Operations Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Operations</CardTitle>
            <button
              onClick={() => {
                setEditingOperation(null);
                setShowOperationForm(true);
              }}
              className="px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Operation
            </button>
          </div>
        </CardHeader>
        <CardContent>
          {operations.length > 0 ? (
            <DataTable data={operations} columns={columns} />
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No operations added yet</p>
              <p className="text-sm">Click "Add Operation" to get started</p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Summary Card */}
      <Card status="success">
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Operations</p>
              <p className="text-3xl font-bold text-foreground">{operations.length}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total SMV (Standard Minutes)</p>
              <p className="text-3xl font-bold text-primary">{totalSMV.toFixed(2)} min</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Direct Labor Cost</p>
              <p className="text-3xl font-bold text-success">{formatCurrency(laborCost)}</p>
            </div>
          </div>
          
          <div className="flex gap-3 mt-6">
            <button
              onClick={handleSaveGamme}
              className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors flex items-center gap-2 font-medium"
            >
              <Save className="w-5 h-5" />
              Save Gamme
            </button>
          </div>
        </CardContent>
      </Card>
      
      {/* Saved Gammes */}
      {gammes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Saved Gammes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {gammes.map((gamme) => (
                <div
                  key={gamme.id}
                  className={`p-4 rounded-lg border transition-all ${
                    gamme.id === activeGammeId
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{gamme.name}</p>
                      <p className="text-sm text-muted-foreground">{gamme.styleRef}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Total SMV</p>
                      <p className="text-lg font-bold text-primary">{gamme.totalSMV.toFixed(2)} min</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Operation Form Modal */}
      {showOperationForm && (
        <OperationForm
          machines={machines}
          onClose={() => {
            setShowOperationForm(false);
            setEditingOperation(null);
          }}
          onSave={handleAddOperation}
          operation={editingOperation}
          nextOrder={operations.length + 1}
        />
      )}
    </div>
  );
}

interface OperationFormProps {
  machines: any[];
  onClose: () => void;
  onSave: (operation: Operation) => void;
  operation: Operation | null;
  nextOrder: number;
}

function OperationForm({ machines, onClose, onSave, operation, nextOrder }: OperationFormProps) {
  const [formData, setFormData] = useState({
    name: operation?.name || '',
    seamLength: operation?.seamLength || 0,
    machineCode: operation?.machineCode || machines[0]?.code || '',
    order: operation?.order || nextOrder,
  });
  
  // Calculate SMV in real-time
  const selectedMachine = machines.find(m => m.code === formData.machineCode);
  const calculatedSMV = selectedMachine 
    ? calculateSMVWithMachine(formData.seamLength, selectedMachine)
    : 0;
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newOperation: Operation = {
      id: operation?.id || `OP-${Date.now()}`,
      name: formData.name,
      seamLength: formData.seamLength,
      machineCode: formData.machineCode,
      smv: calculatedSMV,
      order: formData.order,
    };
    
    onSave(newOperation);
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card-bg rounded-lg p-6 max-w-lg w-full">
        <h3 className="text-xl font-semibold mb-4">
          {operation ? 'Edit Operation' : 'Add New Operation'}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Operation Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Assemblage épaules"
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Machine Type *</label>
            <select
              value={formData.machineCode}
              onChange={(e) => setFormData({ ...formData, machineCode: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              {machines.map((machine) => (
                <option key={machine.id} value={machine.code}>
                  {machine.code} - {machine.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Seam Length (cm)</label>
            <input
              type="number"
              step="0.1"
              value={formData.seamLength}
              onChange={(e) => setFormData({ ...formData, seamLength: parseFloat(e.target.value) || 0 })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="0 for operations like buttonholes"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Leave as 0 for non-seam operations (buttonholes, button attachment)
            </p>
          </div>
          
          {/* Real-time SMV Display */}
          <div className="p-4 bg-success-bg rounded-lg border border-success/20">
            <p className="text-sm text-muted-foreground mb-1">Calculated SMV</p>
            <p className="text-2xl font-bold text-success">{calculatedSMV.toFixed(2)} minutes</p>
            {selectedMachine && (
              <p className="text-xs text-muted-foreground mt-2">
                Using {selectedMachine.name} @ {selectedMachine.maxRPM} RPM
              </p>
            )}
          </div>
          
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
            >
              {operation ? 'Update' : 'Add'} Operation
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

