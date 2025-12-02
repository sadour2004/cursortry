'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import {
  DEFAULT_MACHINES,
  DEFAULT_OPERATORS,
  DEFAULT_PRODUCTION_LINES,
  DEFAULT_FINANCIAL_SETTINGS,
  SAMPLE_OPERATIONS,
} from '@/lib/constants';

// Types
export interface Machine {
  id: string;
  code: string;
  name: string;
  maxRPM: number;
  allowanceFactor: number;
  stitchDensity: number;
}

export interface Operator {
  id: string;
  name: string;
  polyvalence: number;
  status: 'available' | 'assigned' | 'on-leave';
  assignedLine: string | null;
}

export interface ProductionLine {
  id: string;
  name: string;
  efficiency: number;
  output: number;
  target: number;
  currentStyle: string;
  defectRate: number;
  activeOperators: number;
  status: 'running' | 'stopped' | 'warning';
}

export interface Operation {
  id: string;
  name: string;
  seamLength: number;
  machineCode: string;
  smv: number;
  order: number;
}

export interface Gamme {
  id: string;
  name: string;
  styleRef: string;
  operations: Operation[];
  totalSMV: number;
  laborCost: number;
  createdAt: Date;
}

export interface FinancialSettings {
  costPerMinute: number;
  currency: string;
  shiftHours: number;
  overheadRate: number;
  workingDaysPerMonth: number;
}

export interface LineBalancing {
  id: string;
  gammeId: string;
  numberOfOperators: number;
  targetOutput: number;
  taktTime: number;
  assignments: OperatorAssignment[];
  balanceDelay: number;
  efficiency: number;
}

export interface OperatorAssignment {
  operatorId: string;
  operations: string[];
  totalSMV: number;
  saturation: number;
}

export interface MaterialItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  costPerUnit: number;
  totalCost: number;
}

export interface Costing {
  id: string;
  gammeId: string;
  laborCost: number;
  materials: MaterialItem[];
  totalMaterialCost: number;
  primeCost: number;
  overhead: number;
  totalCost: number;
  salePrice: number;
  netMargin: number;
  marginPercentage: number;
}

// State Interface
interface MberaTexState {
  // Configuration
  financialSettings: FinancialSettings;
  machines: Machine[];
  operators: Operator[];
  
  // Production
  productionLines: ProductionLine[];
  
  // Gamme & Costing
  gammes: Gamme[];
  activeGammeId: string | null;
  lineBalancings: LineBalancing[];
  costings: Costing[];
  
  // UI State
  sidebarCollapsed: boolean;
}

// Action Types
type Action =
  | { type: 'UPDATE_FINANCIAL_SETTINGS'; payload: Partial<FinancialSettings> }
  | { type: 'ADD_MACHINE'; payload: Machine }
  | { type: 'UPDATE_MACHINE'; payload: Machine }
  | { type: 'DELETE_MACHINE'; payload: string }
  | { type: 'ADD_OPERATOR'; payload: Operator }
  | { type: 'UPDATE_OPERATOR'; payload: Operator }
  | { type: 'DELETE_OPERATOR'; payload: string }
  | { type: 'UPDATE_PRODUCTION_LINE'; payload: ProductionLine }
  | { type: 'ADD_GAMME'; payload: Gamme }
  | { type: 'UPDATE_GAMME'; payload: Gamme }
  | { type: 'DELETE_GAMME'; payload: string }
  | { type: 'SET_ACTIVE_GAMME'; payload: string | null }
  | { type: 'ADD_LINE_BALANCING'; payload: LineBalancing }
  | { type: 'UPDATE_LINE_BALANCING'; payload: LineBalancing }
  | { type: 'ADD_COSTING'; payload: Costing }
  | { type: 'UPDATE_COSTING'; payload: Costing }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'RECALCULATE_ALL' };

// Initial State
const initialState: MberaTexState = {
  financialSettings: DEFAULT_FINANCIAL_SETTINGS,
  machines: DEFAULT_MACHINES,
  operators: DEFAULT_OPERATORS,
  productionLines: DEFAULT_PRODUCTION_LINES,
  gammes: [
    {
      id: 'GAMME-001',
      name: 'T-Shirt Polo Standard',
      styleRef: 'T-SHIRT-POLO-001',
      operations: SAMPLE_OPERATIONS,
      totalSMV: SAMPLE_OPERATIONS.reduce((sum, op) => sum + op.smv, 0),
      laborCost: SAMPLE_OPERATIONS.reduce((sum, op) => sum + op.smv, 0) * DEFAULT_FINANCIAL_SETTINGS.costPerMinute,
      createdAt: new Date(),
    },
  ],
  activeGammeId: 'GAMME-001',
  lineBalancings: [],
  costings: [],
  sidebarCollapsed: false,
};

// Reducer
function mberaTexReducer(state: MberaTexState, action: Action): MberaTexState {
  switch (action.type) {
    case 'UPDATE_FINANCIAL_SETTINGS': {
      const newFinancialSettings = { ...state.financialSettings, ...action.payload };
      
      // Cascade: Recalculate all gammes and costings with new cost per minute
      const updatedGammes = state.gammes.map(gamme => ({
        ...gamme,
        laborCost: gamme.totalSMV * newFinancialSettings.costPerMinute,
      }));
      
      const updatedCostings = state.costings.map(costing => {
        const gamme = updatedGammes.find(g => g.id === costing.gammeId);
        const laborCost = gamme ? gamme.laborCost : costing.laborCost;
        const primeCost = laborCost + costing.totalMaterialCost;
        const overhead = (primeCost * newFinancialSettings.overheadRate) / 100;
        const totalCost = primeCost + overhead;
        const netMargin = costing.salePrice - totalCost;
        const marginPercentage = costing.salePrice > 0 ? (netMargin / costing.salePrice) * 100 : 0;
        
        return {
          ...costing,
          laborCost,
          primeCost,
          overhead,
          totalCost,
          netMargin,
          marginPercentage,
        };
      });
      
      return {
        ...state,
        financialSettings: newFinancialSettings,
        gammes: updatedGammes,
        costings: updatedCostings,
      };
    }
    
    case 'ADD_MACHINE':
      return {
        ...state,
        machines: [...state.machines, action.payload],
      };
    
    case 'UPDATE_MACHINE': {
      // When machine specs change, recalculate affected operations
      return {
        ...state,
        machines: state.machines.map(m => m.id === action.payload.id ? action.payload : m),
      };
    }
    
    case 'DELETE_MACHINE':
      return {
        ...state,
        machines: state.machines.filter(m => m.id !== action.payload),
      };
    
    case 'ADD_OPERATOR':
      return {
        ...state,
        operators: [...state.operators, action.payload],
      };
    
    case 'UPDATE_OPERATOR':
      return {
        ...state,
        operators: state.operators.map(o => o.id === action.payload.id ? action.payload : o),
      };
    
    case 'DELETE_OPERATOR':
      return {
        ...state,
        operators: state.operators.filter(o => o.id !== action.payload),
      };
    
    case 'UPDATE_PRODUCTION_LINE':
      return {
        ...state,
        productionLines: state.productionLines.map(l => 
          l.id === action.payload.id ? action.payload : l
        ),
      };
    
    case 'ADD_GAMME':
      return {
        ...state,
        gammes: [...state.gammes, action.payload],
      };
    
    case 'UPDATE_GAMME': {
      const updatedGammes = state.gammes.map(g => 
        g.id === action.payload.id ? action.payload : g
      );
      
      // Cascade: Update costings that reference this gamme
      const updatedCostings = state.costings.map(costing => {
        if (costing.gammeId === action.payload.id) {
          const laborCost = action.payload.laborCost;
          const primeCost = laborCost + costing.totalMaterialCost;
          const overhead = (primeCost * state.financialSettings.overheadRate) / 100;
          const totalCost = primeCost + overhead;
          const netMargin = costing.salePrice - totalCost;
          const marginPercentage = costing.salePrice > 0 ? (netMargin / costing.salePrice) * 100 : 0;
          
          return {
            ...costing,
            laborCost,
            primeCost,
            overhead,
            totalCost,
            netMargin,
            marginPercentage,
          };
        }
        return costing;
      });
      
      return {
        ...state,
        gammes: updatedGammes,
        costings: updatedCostings,
      };
    }
    
    case 'DELETE_GAMME':
      return {
        ...state,
        gammes: state.gammes.filter(g => g.id !== action.payload),
        activeGammeId: state.activeGammeId === action.payload ? null : state.activeGammeId,
      };
    
    case 'SET_ACTIVE_GAMME':
      return {
        ...state,
        activeGammeId: action.payload,
      };
    
    case 'ADD_LINE_BALANCING':
      return {
        ...state,
        lineBalancings: [...state.lineBalancings, action.payload],
      };
    
    case 'UPDATE_LINE_BALANCING':
      return {
        ...state,
        lineBalancings: state.lineBalancings.map(lb => 
          lb.id === action.payload.id ? action.payload : lb
        ),
      };
    
    case 'ADD_COSTING':
      return {
        ...state,
        costings: [...state.costings, action.payload],
      };
    
    case 'UPDATE_COSTING':
      return {
        ...state,
        costings: state.costings.map(c => 
          c.id === action.payload.id ? action.payload : c
        ),
      };
    
    case 'TOGGLE_SIDEBAR':
      return {
        ...state,
        sidebarCollapsed: !state.sidebarCollapsed,
      };
    
    case 'RECALCULATE_ALL': {
      // Comprehensive recalculation when needed
      const updatedGammes = state.gammes.map(gamme => ({
        ...gamme,
        laborCost: gamme.totalSMV * state.financialSettings.costPerMinute,
      }));
      
      return {
        ...state,
        gammes: updatedGammes,
      };
    }
    
    default:
      return state;
  }
}

// Context
const MberaTexContext = createContext<{
  state: MberaTexState;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

// Provider
export function MberaTexProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(mberaTexReducer, initialState);
  
  return (
    <MberaTexContext.Provider value={{ state, dispatch }}>
      {children}
    </MberaTexContext.Provider>
  );
}

// Hook
export function useMberaTex() {
  const context = useContext(MberaTexContext);
  if (context === undefined) {
    throw new Error('useMberaTex must be used within a MberaTexProvider');
  }
  return context;
}

// Utility Hooks
export function useGlobalKPIs() {
  const { state } = useMberaTex();
  
  const totalOutput = state.productionLines.reduce((sum, line) => sum + line.output, 0);
  const totalTarget = state.productionLines.reduce((sum, line) => sum + line.target, 0);
  const activeMachines = state.productionLines.reduce((sum, line) => sum + line.activeOperators, 0);
  const overallEfficiency = state.productionLines.length > 0
    ? state.productionLines.reduce((sum, line) => sum + line.efficiency, 0) / state.productionLines.length
    : 0;
  
  // Estimate net profit (simplified)
  const activeGamme = state.gammes.find(g => g.id === state.activeGammeId);
  const estimatedProfit = activeGamme ? totalOutput * (activeGamme.laborCost * 0.3) : 0;
  
  return {
    totalOutput,
    totalTarget,
    activeMachines,
    overallEfficiency,
    estimatedProfit,
  };
}

export function useActiveGamme() {
  const { state } = useMberaTex();
  return state.gammes.find(g => g.id === state.activeGammeId) || null;
}

