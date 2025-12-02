// Machine Type Constants
export const MACHINE_TYPES = {
  PIQUEUSE: '301',
  SURJETEUSE: '516',
  RECOUVREUSE: '562',
  BOUTONNIERE: '580',
  POSE_BOUTON: '585',
} as const;

// Default Machine Library
export const DEFAULT_MACHINES = [
  {
    id: '1',
    code: '301',
    name: 'Piqueuse Plate',
    maxRPM: 5000,
    allowanceFactor: 1.15,
    stitchDensity: 3, // stitches per cm
  },
  {
    id: '2',
    code: '516',
    name: 'Surjeteuse 5 Fils',
    maxRPM: 7000,
    allowanceFactor: 1.12,
    stitchDensity: 4,
  },
  {
    id: '3',
    code: '562',
    name: 'Recouvreuse',
    maxRPM: 6000,
    allowanceFactor: 1.18,
    stitchDensity: 3.5,
  },
  {
    id: '4',
    code: '580',
    name: 'Boutonnière Auto',
    maxRPM: 4000,
    allowanceFactor: 1.25,
    stitchDensity: 2,
  },
  {
    id: '5',
    code: '585',
    name: 'Pose Bouton',
    maxRPM: 3500,
    allowanceFactor: 1.20,
    stitchDensity: 2.5,
  },
];

// Default Operators
export const DEFAULT_OPERATORS = [
  {
    id: 'OP001',
    name: 'Fatima Zahra',
    polyvalence: 5,
    status: 'available',
    assignedLine: null,
  },
  {
    id: 'OP002',
    name: 'Ahmed El Idrissi',
    polyvalence: 4,
    status: 'available',
    assignedLine: null,
  },
  {
    id: 'OP003',
    name: 'Samira Bennani',
    polyvalence: 5,
    status: 'available',
    assignedLine: null,
  },
  {
    id: 'OP004',
    name: 'Youssef Alami',
    polyvalence: 3,
    status: 'available',
    assignedLine: null,
  },
  {
    id: 'OP005',
    name: 'Khadija Merzouki',
    polyvalence: 4,
    status: 'available',
    assignedLine: null,
  },
  {
    id: 'OP006',
    name: 'Hassan Tazi',
    polyvalence: 3,
    status: 'available',
    assignedLine: null,
  },
  {
    id: 'OP007',
    name: 'Nadia Cherkaoui',
    polyvalence: 5,
    status: 'available',
    assignedLine: null,
  },
  {
    id: 'OP008',
    name: 'Mohamed Senhaji',
    polyvalence: 4,
    status: 'available',
    assignedLine: null,
  },
];

// Default Production Lines
export const DEFAULT_PRODUCTION_LINES = [
  {
    id: 'LINE001',
    name: 'Chaîne A',
    efficiency: 87,
    output: 435,
    target: 500,
    currentStyle: 'T-SHIRT-POLO-001',
    defectRate: 2.1,
    activeOperators: 12,
    status: 'running',
  },
  {
    id: 'LINE002',
    name: 'Chaîne B',
    efficiency: 62,
    output: 248,
    target: 400,
    currentStyle: 'PANTALON-JEAN-045',
    defectRate: 4.8,
    activeOperators: 10,
    status: 'warning',
  },
  {
    id: 'LINE003',
    name: 'Chaîne C',
    efficiency: 91,
    output: 546,
    target: 600,
    currentStyle: 'CHEMISE-DRESS-023',
    defectRate: 1.5,
    activeOperators: 15,
    status: 'running',
  },
];

// Sample Gamme Operations
export const SAMPLE_OPERATIONS = [
  {
    id: 'OP-001',
    name: 'Assemblage épaules',
    seamLength: 38,
    machineCode: '516',
    smv: 0.42,
    order: 1,
  },
  {
    id: 'OP-002',
    name: 'Pose col',
    seamLength: 45,
    machineCode: '301',
    smv: 0.58,
    order: 2,
  },
  {
    id: 'OP-003',
    name: 'Fermeture côtés',
    seamLength: 52,
    machineCode: '516',
    smv: 0.48,
    order: 3,
  },
  {
    id: 'OP-004',
    name: 'Montage manches',
    seamLength: 68,
    machineCode: '301',
    smv: 0.75,
    order: 4,
  },
  {
    id: 'OP-005',
    name: 'Ourlet bas',
    seamLength: 85,
    machineCode: '562',
    smv: 0.65,
    order: 5,
  },
  {
    id: 'OP-006',
    name: 'Ourlet manches',
    seamLength: 32,
    machineCode: '562',
    smv: 0.38,
    order: 6,
  },
  {
    id: 'OP-007',
    name: 'Boutonnières',
    seamLength: 0,
    machineCode: '580',
    smv: 0.92,
    order: 7,
  },
  {
    id: 'OP-008',
    name: 'Pose boutons',
    seamLength: 0,
    machineCode: '585',
    smv: 0.68,
    order: 8,
  },
];

// Financial Defaults
export const DEFAULT_FINANCIAL_SETTINGS = {
  costPerMinute: 0.85, // DH
  currency: 'DH',
  shiftHours: 8,
  overheadRate: 25, // percentage
  workingDaysPerMonth: 22,
};

// Status Thresholds
export const EFFICIENCY_THRESHOLDS = {
  OPTIMAL: 85,
  WARNING: 60,
  CRITICAL: 0,
};

// Status Color Mapping
export const STATUS_COLORS = {
  success: {
    border: 'border-l-success',
    bg: 'bg-success-bg',
    text: 'text-success',
    badge: 'bg-success text-white',
  },
  warning: {
    border: 'border-l-warning',
    bg: 'bg-warning-bg',
    text: 'text-warning',
    badge: 'bg-warning text-white',
  },
  critical: {
    border: 'border-l-critical',
    bg: 'bg-critical-bg',
    text: 'text-critical',
    badge: 'bg-critical text-white',
  },
};

