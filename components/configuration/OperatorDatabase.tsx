'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { DataTable, Column } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useMberaTex, Operator } from '@/context/MberaTexContext';
import { Plus, Edit, Trash2, Users } from 'lucide-react';

export function OperatorDatabase() {
  const { state, dispatch } = useMberaTex();
  const { operators } = state;
  
  const [showForm, setShowForm] = useState(false);
  const [editingOperator, setEditingOperator] = useState<Operator | null>(null);
  
  const columns: Column<Operator>[] = [
    { key: 'id', header: 'Operator ID', sortable: true },
    { key: 'name', header: 'Name', sortable: true },
    {
      key: 'polyvalence',
      header: 'Skill Level',
      sortable: true,
      accessor: (op) => (
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`w-2 h-4 rounded-sm ${
                  i < op.polyvalence ? 'bg-primary' : 'bg-border'
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium">{op.polyvalence}/5</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      accessor: (op) => (
        <StatusBadge
          status={op.status === 'available' ? 'success' : op.status === 'assigned' ? 'warning' : 'default'}
          size="sm"
        >
          {op.status}
        </StatusBadge>
      ),
    },
    { key: 'assignedLine', header: 'Assigned Line', accessor: (op) => op.assignedLine || '-' },
    {
      key: 'actions',
      header: 'Actions',
      accessor: (operator) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(operator)}
            className="p-1 text-primary hover:bg-primary/10 rounded"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(operator.id)}
            className="p-1 text-critical hover:bg-critical/10 rounded"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];
  
  const handleEdit = (operator: Operator) => {
    setEditingOperator(operator);
    setShowForm(true);
  };
  
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this operator?')) {
      dispatch({ type: 'DELETE_OPERATOR', payload: id });
    }
  };
  
  const handleAddNew = () => {
    setEditingOperator(null);
    setShowForm(true);
  };
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            <CardTitle>Operator Database</CardTitle>
          </div>
          <button
            onClick={handleAddNew}
            className="px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Operator
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <DataTable data={operators} columns={columns} />
        
        {showForm && (
          <OperatorForm
            operator={editingOperator}
            onClose={() => setShowForm(false)}
            onSave={(operator) => {
              if (editingOperator) {
                dispatch({ type: 'UPDATE_OPERATOR', payload: operator });
              } else {
                dispatch({ type: 'ADD_OPERATOR', payload: operator });
              }
              setShowForm(false);
            }}
          />
        )}
      </CardContent>
    </Card>
  );
}

interface OperatorFormProps {
  operator: Operator | null;
  onClose: () => void;
  onSave: (operator: Operator) => void;
}

function OperatorForm({ operator, onClose, onSave }: OperatorFormProps) {
  const [formData, setFormData] = useState<Operator>({
    id: operator?.id || `OP${Date.now().toString().slice(-3)}`,
    name: operator?.name || '',
    polyvalence: operator?.polyvalence || 3,
    status: operator?.status || 'available',
    assignedLine: operator?.assignedLine || null,
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card-bg rounded-lg p-6 max-w-md w-full">
        <h3 className="text-xl font-semibold mb-4">
          {operator ? 'Edit Operator' : 'Add New Operator'}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Operator ID</label>
            <input
              type="text"
              value={formData.id}
              onChange={(e) => setFormData({ ...formData, id: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
              disabled={!!operator}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Skill Level (Polyvalence)</label>
            <input
              type="number"
              min="1"
              max="5"
              value={formData.polyvalence}
              onChange={(e) => setFormData({ ...formData, polyvalence: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <p className="text-xs text-muted-foreground mt-1">1 = Beginner, 5 = Expert</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="available">Available</option>
              <option value="assigned">Assigned</option>
              <option value="on-leave">On Leave</option>
            </select>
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

