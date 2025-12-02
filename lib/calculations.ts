import { Machine, Operation, OperatorAssignment } from '@/context/MberaTexContext';

/**
 * Calculate Standard Minute Value (SMV) for an operation
 * @param seamLength - Length of seam in centimeters
 * @param rpm - Machine RPM (Revolutions Per Minute)
 * @param stitchDensity - Stitches per centimeter
 * @param handlingTime - Additional handling time in minutes (default: 0.05)
 * @param bundleAllowance - Bundle handling allowance in minutes (default: 0.03)
 * @param allowanceFactor - Machine-specific allowance factor (default: 1.15)
 * @returns SMV in minutes
 */
export function calculateSMV(
  seamLength: number,
  rpm: number,
  stitchDensity: number,
  handlingTime: number = 0.05,
  bundleAllowance: number = 0.03,
  allowanceFactor: number = 1.15
): number {
  if (seamLength === 0 || rpm === 0 || stitchDensity === 0) {
    // For operations like buttonholes or button attachment, use base time
    return (handlingTime + bundleAllowance) * allowanceFactor;
  }
  
  // Calculate total stitches needed
  const totalStitches = seamLength * stitchDensity;
  
  // Calculate machine time in minutes
  const machineTime = totalStitches / rpm;
  
  // Add handling and bundle time
  const baseTime = machineTime + handlingTime + bundleAllowance;
  
  // Apply allowance factor
  const finalSMV = baseTime * allowanceFactor;
  
  return Math.round(finalSMV * 100) / 100; // Round to 2 decimals
}

/**
 * Calculate SMV using machine object
 * @param seamLength - Length of seam in centimeters
 * @param machine - Machine object with specs
 * @returns SMV in minutes
 */
export function calculateSMVWithMachine(
  seamLength: number,
  machine: Machine
): number {
  return calculateSMV(
    seamLength,
    machine.maxRPM,
    machine.stitchDensity,
    0.05,
    0.03,
    machine.allowanceFactor
  );
}

/**
 * Calculate total SMV for a list of operations
 * @param operations - Array of operations
 * @returns Total SMV in minutes
 */
export function calculateTotalSMV(operations: Operation[]): number {
  const total = operations.reduce((sum, op) => sum + op.smv, 0);
  return Math.round(total * 100) / 100;
}

/**
 * Calculate Takt Time
 * @param availableMinutes - Available working minutes in a shift
 * @param targetOutput - Target production quantity
 * @returns Takt time in minutes per piece
 */
export function calculateTaktTime(
  availableMinutes: number,
  targetOutput: number
): number {
  if (targetOutput === 0) return 0;
  return availableMinutes / targetOutput;
}

/**
 * Calculate Line Balancing
 * This algorithm distributes operations to operators to minimize idle time
 * @param operations - Array of operations with SMV
 * @param numberOfOperators - Number of available operators
 * @param shiftHours - Working hours per shift
 * @returns Line balancing result
 */
export function calculateLineBalancing(
  operations: Operation[],
  numberOfOperators: number,
  shiftHours: number,
  targetOutput: number
): {
  assignments: OperatorAssignment[];
  taktTime: number;
  balanceDelay: number;
  efficiency: number;
  bottleneckOperator: number | null;
} {
  if (operations.length === 0 || numberOfOperators === 0) {
    return {
      assignments: [],
      taktTime: 0,
      balanceDelay: 0,
      efficiency: 0,
      bottleneckOperator: null,
    };
  }
  
  // Calculate available minutes
  const availableMinutes = shiftHours * 60;
  
  // Calculate takt time
  const taktTime = calculateTaktTime(availableMinutes, targetOutput);
  
  // Sort operations by SMV descending (largest first - helps with balancing)
  const sortedOperations = [...operations].sort((a, b) => b.smv - a.smv);
  
  // Initialize operator assignments
  const assignments: OperatorAssignment[] = Array.from({ length: numberOfOperators }, (_, i) => ({
    operatorId: `Operator-${i + 1}`,
    operations: [],
    totalSMV: 0,
    saturation: 0,
  }));
  
  // Greedy algorithm: Assign each operation to the least loaded operator
  for (const operation of sortedOperations) {
    // Find operator with minimum load
    const minLoadOperator = assignments.reduce((min, current) =>
      current.totalSMV < min.totalSMV ? current : min
    );
    
    // Assign operation to this operator
    minLoadOperator.operations.push(operation.id);
    minLoadOperator.totalSMV += operation.smv;
  }
  
  // Calculate saturation for each operator
  const maxSMV = Math.max(...assignments.map(a => a.totalSMV));
  let bottleneckOperator: number | null = null;
  
  assignments.forEach((assignment, index) => {
    assignment.saturation = taktTime > 0 ? (assignment.totalSMV / taktTime) * 100 : 0;
    
    if (assignment.totalSMV === maxSMV) {
      bottleneckOperator = index;
    }
  });
  
  // Calculate Balance Delay
  // Balance Delay = (n × Takt Time - Σ SMV) / (n × Takt Time) × 100
  const totalSMV = operations.reduce((sum, op) => sum + op.smv, 0);
  const totalAvailableTime = numberOfOperators * taktTime;
  const balanceDelay = totalAvailableTime > 0
    ? ((totalAvailableTime - totalSMV) / totalAvailableTime) * 100
    : 0;
  
  // Calculate line efficiency
  const efficiency = 100 - balanceDelay;
  
  return {
    assignments,
    taktTime: Math.round(taktTime * 100) / 100,
    balanceDelay: Math.round(balanceDelay * 100) / 100,
    efficiency: Math.round(efficiency * 100) / 100,
    bottleneckOperator,
  };
}

/**
 * Calculate production capacity
 * @param totalSMV - Total SMV of all operations
 * @param numberOfOperators - Number of operators
 * @param shiftHours - Working hours per shift
 * @param efficiency - Expected line efficiency (0-100)
 * @returns Expected daily output
 */
export function calculateProductionCapacity(
  totalSMV: number,
  numberOfOperators: number,
  shiftHours: number,
  efficiency: number = 85
): number {
  if (totalSMV === 0) return 0;
  
  const availableMinutes = numberOfOperators * shiftHours * 60;
  const effectiveMinutes = availableMinutes * (efficiency / 100);
  const capacity = effectiveMinutes / totalSMV;
  
  return Math.floor(capacity);
}

/**
 * Calculate costing details
 * @param laborCost - Total labor cost
 * @param materialCost - Total material cost
 * @param overheadRate - Overhead rate as percentage
 * @param salePrice - Selling price
 * @returns Costing breakdown
 */
export function calculateCosting(
  laborCost: number,
  materialCost: number,
  overheadRate: number,
  salePrice: number
): {
  primeCost: number;
  overhead: number;
  totalCost: number;
  netMargin: number;
  marginPercentage: number;
  breakEven: number;
} {
  const primeCost = laborCost + materialCost;
  const overhead = (primeCost * overheadRate) / 100;
  const totalCost = primeCost + overhead;
  const netMargin = salePrice - totalCost;
  const marginPercentage = salePrice > 0 ? (netMargin / salePrice) * 100 : 0;
  const breakEven = totalCost > 0 ? totalCost / (1 - (overheadRate / 100)) : 0;
  
  return {
    primeCost: Math.round(primeCost * 100) / 100,
    overhead: Math.round(overhead * 100) / 100,
    totalCost: Math.round(totalCost * 100) / 100,
    netMargin: Math.round(netMargin * 100) / 100,
    marginPercentage: Math.round(marginPercentage * 100) / 100,
    breakEven: Math.round(breakEven * 100) / 100,
  };
}

/**
 * Get status based on efficiency
 * @param efficiency - Efficiency percentage
 * @returns Status: 'success' | 'warning' | 'critical'
 */
export function getEfficiencyStatus(efficiency: number): 'success' | 'warning' | 'critical' {
  if (efficiency >= 85) return 'success';
  if (efficiency >= 60) return 'warning';
  return 'critical';
}

/**
 * Format currency
 * @param amount - Amount to format
 * @param currency - Currency symbol (default: 'DH')
 * @returns Formatted currency string
 */
export function formatCurrency(amount: number, currency: string = 'DH'): string {
  return `${amount.toFixed(2)} ${currency}`;
}

/**
 * Format percentage
 * @param value - Percentage value
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted percentage string
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Calculate Overall Equipment Effectiveness (OEE)
 * @param availability - Availability percentage (0-100)
 * @param performance - Performance percentage (0-100)
 * @param quality - Quality percentage (0-100)
 * @returns OEE percentage
 */
export function calculateOEE(
  availability: number,
  performance: number,
  quality: number
): number {
  const oee = (availability / 100) * (performance / 100) * (quality / 100) * 100;
  return Math.round(oee * 100) / 100;
}

