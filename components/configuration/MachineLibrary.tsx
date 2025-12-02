'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { DataTable, Column } from '@/components/ui/DataTable';
import { useMberaTex, Machine } from '@/context/MberaTexContext';
import { Plus, Edit, Trash2, Settings as SettingsIcon } from 'lucide-react';

export function MachineLibrary() {
  const { state, dispatch } = useMberaTex();
  const { machines } = state;
  
  const [showForm, setShowForm] = useState(false);
  const [editingMachine, setEditingMachine] = useState<Machine | null>(null);
  
  const columns: Column<Machine>[] = [
    { key: 'code', header: 'Code', sortable: true },
    { key: 'name', header: 'Machine Name', sortable: true },
    { key: 'maxRPM', header: 'Max RPM', sortable: true, accessor: (m) => m.maxRPM.toLocaleString() },
    { key: 'stitchDensity', header: 'Stitch Density', sortable: true, accessor: (m) => `${m.stitchDensity} /cm` },
    { key: 'allowanceFactor', header: 'Allowance', sortable: true, accessor: (m) => `${m.allowanceFactor}x` },
    {
      key: 'actions',
      header: 'Actions',
      accessor: (machine) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(machine)}
            className="p-1 text-primary hover:bg-primary/10 rounded"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(machine.id)}
            className="p-1 text-critical hover:bg-critical/10 rounded"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];
  
  const handleEdit = (machine: Machine) => {
    setEditingMachine(machine);
    setShowForm(true);
  };
  
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this machine?')) {
      dispatch({ type: 'DELETE_MACHINE', payload: id });
    }
  };
  
  const handleAddNew = () => {
    setEditingMachine(null);
    setShowForm(true);
  };
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-primary" />
            <CardTitle>Machine Library</CardTitle>
          </div>
          <button
            onClick={handleAddNew}
            className="px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Machine
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <DataTable data={machines} columns={columns} />
        
        {showForm && (
          <MachineForm
            machine={editingMachine}
            onClose={() => setShowForm(false)}
            onSave={(machine) => {
              if (editingMachine) {
                dispatch({ type: 'UPDATE_MACHINE', payload: machine });
              } else {
                dispatch({ type: 'ADD_MACHINE', payload: { ...machine, id: Date.now().toString() } });
              }
              setShowForm(false);
            }}
          />
        )}
      </CardContent>
    </Card>
  );
}

interface MachineFormProps {
  machine: Machine | null;
  onClose: () => void;
  onSave: (machine: Machine) => void;
}

function MachineForm({ machine, onClose, onSave }: MachineFormProps) {
  const [formData, setFormData] = useState<Omit<Machine, 'id'>>({
    code: machine?.code || '',
    name: machine?.name || '',
    maxRPM: machine?.maxRPM || 5000,
    allowanceFactor: machine?.allowanceFactor || 1.15,
    stitchDensity: machine?.stitchDensity || 3,
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: machine?.id || '' } as Machine);
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card-bg rounded-lg p-6 max-w-md w-full">
        <h3 className="text-xl font-semibold mb-4">
          {machine ? 'Edit Machine' : 'Add New Machine'}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Machine Code</label>
            <input
              type="text"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Machine Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Max RPM</label>
            <input
              type="number"
              value={formData.maxRPM}
              onChange={(e) => setFormData({ ...formData, maxRPM: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Stitch Density (/cm)</label>
            <input
              type="number"
              step="0.1"
              value={formData.stitchDensity}
              onChange={(e) => setFormData({ ...formData, stitchDensity: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Allowance Factor</label>
            <input
              type="number"
              step="0.01"
              value={formData.allowanceFactor}
              onChange={(e) => setFormData({ ...formData, allowanceFactor: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
            >
              Save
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

