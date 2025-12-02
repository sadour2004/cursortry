'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useMberaTex } from '@/context/MberaTexContext';
import { calculateLineBalancing, formatPercentage } from '@/lib/calculations';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { BarChart3, Users, TrendingDown, Clock, AlertTriangle } from 'lucide-react';

export default function BalancingPage() {
  const { state } = useMberaTex();
  const { gammes, financialSettings, operators } = state;
  
  const [selectedGammeId, setSelectedGammeId] = useState(gammes[0]?.id || '');
  const [numberOfOperators, setNumberOfOperators] = useState(10);
  const [targetOutput, setTargetOutput] = useState(400);
  
  const selectedGamme = gammes.find(g => g.id === selectedGammeId);
  
  // Calculate line balancing
  const balancingResult = useMemo(() => {
    if (!selectedGamme || !selectedGamme.operations.length) {
      return null;
    }
    
    return calculateLineBalancing(
      selectedGamme.operations,
      numberOfOperators,
      financialSettings.shiftHours,
      targetOutput
    );
  }, [selectedGamme, numberOfOperators, financialSettings.shiftHours, targetOutput]);
  
  // Prepare chart data
  const chartData = useMemo(() => {
    if (!balancingResult) return [];
    
    return balancingResult.assignments.map((assignment, index) => ({
      name: `Op ${index + 1}`,
      workload: parseFloat(assignment.totalSMV.toFixed(2)),
      saturation: parseFloat(assignment.saturation.toFixed(1)),
      taktTime: parseFloat(balancingResult.taktTime.toFixed(2)),
    }));
  }, [balancingResult]);
  
  const getStatusFromSaturation = (saturation: number): 'success' | 'warning' | 'critical' => {
    if (saturation > 100) return 'critical';
    if (saturation >= 90) return 'warning';
    return 'success';
  };
  
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Algorithmic Line Balancing</h1>
        <p className="text-muted-foreground mt-1">
          Optimize operator distribution and minimize idle time
        </p>
      </div>
      
      {/* Input Parameters Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            <CardTitle>Balancing Parameters</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Select Gamme *
              </label>
              <select
                value={selectedGammeId}
                onChange={(e) => setSelectedGammeId(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {gammes.map((gamme) => (
                  <option key={gamme.id} value={gamme.id}>
                    {gamme.name} ({gamme.totalSMV.toFixed(2)} min)
                  </option>
                ))}
              </select>
              {selectedGamme && (
                <p className="text-xs text-muted-foreground mt-1">
                  {selectedGamme.operations.length} operations
                </p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Number of Operators
              </label>
              <input
                type="number"
                min="1"
                max={operators.length}
                value={numberOfOperators}
                onChange={(e) => setNumberOfOperators(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {operators.filter(o => o.status === 'available').length} available
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Target Output (pieces/day)
              </label>
              <input
                type="number"
                min="1"
                value={targetOutput}
                onChange={(e) => setTargetOutput(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Results */}
      {balancingResult && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Takt Time</p>
                    <p className="text-2xl font-bold text-foreground">
                      {balancingResult.taktTime.toFixed(2)} min
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent>
                <div className="flex items-center gap-3">
                  <TrendingDown className="w-8 h-8 text-warning" />
                  <div>
                    <p className="text-sm text-muted-foreground">Balance Delay</p>
                    <p className="text-2xl font-bold text-foreground">
                      {balancingResult.balanceDelay.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent>
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-8 h-8 text-success" />
                  <div>
                    <p className="text-sm text-muted-foreground">Line Efficiency</p>
                    <p className="text-2xl font-bold text-success">
                      {balancingResult.efficiency.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent>
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-8 h-8 text-critical" />
                  <div>
                    <p className="text-sm text-muted-foreground">Bottleneck</p>
                    <p className="text-2xl font-bold text-foreground">
                      {balancingResult.bottleneckOperator !== null 
                        ? `Operator ${balancingResult.bottleneckOperator + 1}`
                        : 'None'
                      }
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Workload Visualization */}
          <Card>
            <CardHeader>
              <CardTitle>Operator Workload Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    layout="vertical"
                    margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis 
                      type="number" 
                      label={{ value: 'SMV (minutes)', position: 'insideBottom', offset: -10 }}
                    />
                    <YAxis 
                      type="category" 
                      dataKey="name" 
                      label={{ value: 'Operators', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#ffffff', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }}
                      formatter={(value: any, name: string) => {
                        if (name === 'workload') return [`${value} min`, 'Workload'];
                        if (name === 'saturation') return [`${value}%`, 'Saturation'];
                        return [value, name];
                      }}
                    />
                    <Legend />
                    <ReferenceLine 
                      x={balancingResult.taktTime} 
                      stroke="#f59e0b" 
                      strokeDasharray="5 5"
                      label={{ value: 'Takt Time', position: 'top' }}
                    />
                    <Bar 
                      dataKey="workload" 
                      fill="#3b82f6"
                      radius={[0, 4, 4, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-4 p-4 bg-muted/20 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>How to read this chart:</strong> Each bar represents an operator's total workload. 
                  The orange dashed line is the Takt Time (target cycle time). Operators with workload exceeding 
                  the Takt Time create bottlenecks.
                </p>
              </div>
            </CardContent>
          </Card>
          
          {/* Saturation Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Operator Saturation Levels</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" />
                    <YAxis 
                      label={{ value: 'Saturation (%)', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#ffffff', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }}
                    />
                    <ReferenceLine 
                      y={100} 
                      stroke="#ef4444" 
                      strokeDasharray="5 5"
                      label="100%"
                    />
                    <ReferenceLine 
                      y={90} 
                      stroke="#f59e0b" 
                      strokeDasharray="5 5"
                      label="90%"
                    />
                    <Bar 
                      dataKey="saturation" 
                      fill="#10b981"
                      radius={[4, 4, 0, 0]}
                      label={{ position: 'top', formatter: (value: number) => `${value}%` }}
                    >
                      {chartData.map((entry, index) => {
                        const status = getStatusFromSaturation(entry.saturation);
                        const color = status === 'critical' ? '#ef4444' : 
                                     status === 'warning' ? '#f59e0b' : '#10b981';
                        return <Bar key={index} fill={color} />;
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          {/* Detailed Assignment Table */}
          <Card>
            <CardHeader>
              <CardTitle>Operator Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {balancingResult.assignments.map((assignment, index) => {
                  const status = getStatusFromSaturation(assignment.saturation);
                  const operations = assignment.operations.map(opId => 
                    selectedGamme?.operations.find(op => op.id === opId)
                  ).filter(Boolean);
                  
                  return (
                    <div 
                      key={index}
                      className="p-4 rounded-lg border border-border hover:border-primary/50 transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Users className="w-5 h-5 text-muted-foreground" />
                          <h4 className="font-semibold text-foreground">
                            Operator {index + 1}
                          </h4>
                          <StatusBadge status={status} size="sm">
                            {assignment.saturation.toFixed(1)}% Saturation
                          </StatusBadge>
                          {index === balancingResult.bottleneckOperator && (
                            <StatusBadge status="critical" size="sm">
                              Bottleneck
                            </StatusBadge>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Total Workload</p>
                          <p className="text-lg font-bold text-foreground">
                            {assignment.totalSMV.toFixed(2)} min
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {operations.map((op) => op && (
                          <div 
                            key={op.id}
                            className="p-2 bg-muted/20 rounded text-sm"
                          >
                            <p className="font-medium">{op.name}</p>
                            <p className="text-muted-foreground">{op.smv.toFixed(2)} min</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </>
      )}
      
      {!balancingResult && gammes.length === 0 && (
        <Card>
          <CardContent>
            <div className="text-center py-12">
              <BarChart3 className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No Gammes Available</h3>
              <p className="text-muted-foreground mb-4">
                You need to create a Gamme first before balancing a line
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
    </div>
  );
}

