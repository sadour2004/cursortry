# MberaTex - Manufacturing Execution System

A high-performance Manufacturing Execution System (MES) and ERP solution designed specifically for the textile industry.

## 🎯 Overview

MberaTex is a comprehensive system that manages the entire lifecycle of garment production:
- **Machine Configuration** → Define your manufacturing equipment
- **Gamme Engineering** → Build operation sequences with automatic SMV calculations
- **Line Balancing** → Optimize operator distribution using intelligent algorithms
- **Production Planning** → Monitor real-time factory performance
- **Financial Costing** → Analyze profitability and margins

## 🚀 Features

### 📊 Command Center Dashboard
- Real-time production line monitoring
- Circular efficiency gauges with color-coded status (Green/Amber/Red)
- Global KPI metrics (Daily Output, Net Profit, OEE)
- Quick action shortcuts

### ⚙️ Global Configuration
- **Financial Settings**: Cost per minute, currency, shift hours, overhead rates
- **Machine Library**: Complete database of sewing machines with specs
- **Operator Database**: Skill matrix and polyvalence tracking (1-5 scale)

### 🧵 Intelligent Gamme Builder
- **Automatic SMV Calculation**: Real-time computation based on:
  - Seam length
  - Machine RPM
  - Stitch density
  - Handling time and allowances
- Direct labor cost calculation
- Multi-operation sequencing

### ⚖️ Algorithmic Line Balancing
- **Smart Distribution**: Greedy algorithm for operator workload optimization
- **Visual Analytics**: 
  - Horizontal bar charts showing saturation levels
  - Takt time reference lines
  - Bottleneck identification
- **Key Metrics**:
  - Balance Delay calculation
  - Line efficiency prediction
  - Operator saturation percentages

### 💰 Dynamic Costing (Fiche de Revient)
- **Cascading Calculations**: Changes in configuration auto-update costs
- **Bill of Materials**: Track fabric, trims, and packaging
- **Profitability Analysis**:
  - Prime cost calculation
  - Overhead absorption
  - Net margin and percentage
  - Break-even analysis
- **Smart Insights**: Color-coded recommendations based on margins

## 🛠️ Technical Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **State Management**: React Context API with useReducer
- **Styling**: Tailwind CSS v4 with custom industrial design tokens
- **Icons**: Lucide React
- **Charts**: Recharts
- **Font**: Inter (Google Fonts)

## 🎨 Design System

### Industrial Color Palette
- **Slate/Zinc Base**: Professional, high-contrast interface
- **Status Colors**:
  - 🟢 Green (≥85%): Optimal performance
  - 🟡 Amber (60-84%): Warning state
  - 🔴 Red (<60%): Critical alert

### UI Components
- High-density data tables with sorting
- Circular progress gauges
- Status badges and dots
- Card-based dashboard layout
- Collapsible sidebar navigation

## 📁 Project Structure

```
mberatex/
├── app/
│   ├── dashboard/          # Command Center
│   ├── configuration/      # Global Settings
│   ├── gamme/             # Gamme Builder
│   ├── balancing/         # Line Balancing
│   ├── costing/           # Financial Costing
│   ├── layout.tsx         # Root layout with sidebar
│   └── page.tsx           # Redirects to dashboard
├── components/
│   ├── ui/                # Reusable UI components
│   ├── dashboard/         # Dashboard-specific components
│   ├── sidebar/           # Navigation sidebar
│   └── configuration/     # Configuration components
├── context/
│   └── MberaTexContext.tsx # Global state management
├── lib/
│   ├── calculations.ts    # SMV & balancing algorithms
│   ├── constants.ts       # Machine codes & defaults
│   └── utils.ts          # Utility functions
└── README.md
```

## 🚦 Getting Started

### Installation

```bash
cd mberatex
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
npm run build
npm start
```

## 📊 Key Algorithms

### SMV Calculation
```typescript
SMV = (Seam Length / (RPM × Stitch Density)) + Handling Time + Bundle Allowance
Final SMV = Base SMV × Allowance Factor
```

### Line Balancing
```typescript
Takt Time = Available Minutes / Target Output
Balance Delay = (n × Takt Time - Σ SMV) / (n × Takt Time) × 100
Line Efficiency = 100 - Balance Delay
```

### Costing Formula
```typescript
Prime Cost = Labor Cost + Material Cost
Overhead = Prime Cost × Overhead Rate %
Total Cost = Prime Cost + Overhead
Net Margin = Sale Price - Total Cost
Margin % = (Net Margin / Sale Price) × 100
```

## 🔄 Data Flow

The application uses a **single source of truth** architecture:

1. **Configuration Changes** → Automatically cascade to:
   - Gamme SMV recalculations
   - Labor cost updates
   - Costing adjustments

2. **Context Provider** → Manages all state with useReducer:
   - Financial settings
   - Machine library
   - Operator database
   - Production lines
   - Gammes and costings

3. **Real-time Updates** → UI components react instantly to state changes

## 📱 Responsive Design

- **Desktop**: Full sidebar with labels
- **Tablet**: Icon-only sidebar
- **Mobile**: Slide-out drawer with overlay

## 🎯 Business Logic

### Efficiency Thresholds
- **Optimal**: ≥85% (Green indicator)
- **Warning**: 60-84% (Amber indicator)
- **Critical**: <60% (Red indicator)

### Profitability Guidelines
- **Excellent**: Margin ≥30%
- **Acceptable**: Margin 15-29%
- **Low**: Margin <15%

## 🔐 Data Persistence

Current implementation uses **in-memory state** for rapid prototyping. The architecture is designed to easily integrate with:
- REST APIs
- GraphQL endpoints
- Database backends (PostgreSQL, MongoDB)

## 🚀 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication and roles
- [ ] Multi-factory support
- [ ] Advanced reporting and analytics
- [ ] PDF export for gammes and costing sheets
- [ ] Real-time WebSocket updates for production lines
- [ ] Mobile app (React Native)

## 📄 License

Proprietary software for textile manufacturing operations.

## 👨‍💼 Contact

For inquiries about MberaTex MES, please contact your system administrator.

---

**Built with precision for the textile industry** 🧵
