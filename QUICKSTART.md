# MberaTex Quick Start Guide

## 🚀 Your Application is Ready!

The MberaTex MES system has been successfully built and is now running at:
**http://localhost:3000**

## 📋 What's Included

### ✅ All Core Modules Implemented

1. **Command Center Dashboard** (`/dashboard`)
   - Real-time production monitoring
   - 3 pre-configured production lines (Chaîne A, B, C)
   - Global KPIs and metrics
   - Color-coded efficiency gauges

2. **Global Configuration** (`/configuration`)
   - Financial settings (Cost per minute: 0.85 DH)
   - Machine library (5 pre-configured machines)
   - Operator database (8 operators with skill levels)

3. **Gamme Builder** (`/gamme`)
   - 1 sample gamme pre-loaded (T-Shirt Polo Standard)
   - Real-time SMV calculation as you type
   - Automatic labor cost calculation

4. **Line Balancing** (`/balancing`)
   - Algorithmic operator distribution
   - Interactive charts (workload & saturation)
   - Bottleneck identification

5. **Dynamic Costing** (`/costing`)
   - Bill of materials tracking
   - Profitability analysis
   - Margin recommendations

## 🎯 How to Use

### Step 1: Explore the Dashboard
1. Open http://localhost:3000
2. You'll see 3 production lines with different efficiency levels:
   - **Chaîne A**: 87% (Optimal - Green)
   - **Chaîne B**: 62% (Warning - Amber)
   - **Chaîne C**: 91% (Optimal - Green)

### Step 2: Configure Your Settings
1. Click **Configuration** in the sidebar
2. Update financial settings if needed
3. Add or modify machines
4. Manage operators

### Step 3: Create a Gamme
1. Go to **Gamme** module
2. Enter gamme name and style reference
3. Click **Add Operation**
4. Fill in operation details:
   - Operation name
   - Machine type (dropdown)
   - Seam length in cm
5. Watch the SMV calculate automatically!
6. Click **Save Gamme**

### Step 4: Balance a Production Line
1. Navigate to **Line Balancing**
2. Select a gamme from dropdown
3. Enter number of operators (e.g., 10)
4. Set target output (e.g., 400 pieces/day)
5. View the automatic distribution and charts

### Step 5: Calculate Costing
1. Go to **Costing** module
2. Select a gamme (labor cost auto-loads)
3. Add materials (fabric, buttons, etc.)
4. Enter sale price
5. View profitability analysis with color-coded insights

## 🎨 Design Features

### Color-Coded Status System
- 🟢 **Green (≥85%)**: Optimal performance
- 🟡 **Amber (60-84%)**: Warning - needs attention
- 🔴 **Red (<60%)**: Critical - immediate action required

### Responsive Sidebar
- **Desktop**: Full width with labels
- **Mobile/Tablet**: Collapsible with hamburger menu

## 💡 Key Features to Try

### Real-Time Calculations
- Change cost per minute in Configuration → Watch labor costs update everywhere
- Modify machine specs → SMV recalculates automatically
- Update overhead rate → All costings refresh instantly

### Smart Algorithms
- **Line Balancing**: Uses greedy algorithm to minimize idle time
- **SMV Calculation**: Considers RPM, stitch density, handling time, and allowances
- **Costing**: Cascading calculations from configuration changes

## 📊 Sample Data Included

### Machines
- 301 - Piqueuse Plate (5000 RPM)
- 516 - Surjeteuse 5 Fils (7000 RPM)
- 562 - Recouvreuse (6000 RPM)
- 580 - Boutonnière Auto (4000 RPM)
- 585 - Pose Bouton (3500 RPM)

### Sample Gamme: T-Shirt Polo Standard
- 8 operations pre-configured
- Total SMV: 4.86 minutes
- Labor cost: 4.13 DH

### Operators
- 8 operators with skill levels 3-5
- All available for assignment

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🔄 Data Flow Example

1. **Update Cost per Minute**: Configuration → 0.85 DH to 1.00 DH
2. **Automatic Cascade**:
   - All gammes recalculate labor costs
   - All costings update total costs
   - Margins recalculate
   - Dashboard profit estimates update

## 📱 Mobile Testing

The application is fully responsive:
- Open on your phone browser: `http://192.168.0.129:3000`
- Sidebar becomes a slide-out drawer
- Tables scroll horizontally
- Cards stack vertically

## 🎯 Next Steps

### Customize Your Data
1. Replace sample production lines with your actual lines
2. Add your real machine inventory
3. Import your operator roster
4. Create gammes for your product catalog

### Extend Functionality
- Add backend API integration
- Connect to a database
- Implement user authentication
- Add PDF export for reports

## ⚡ Pro Tips

1. **Keyboard Navigation**: Use sidebar to quickly jump between modules
2. **Quick Actions**: Dashboard has shortcuts to all main functions
3. **Status Indicators**: Look for colored borders on cards - they indicate performance levels
4. **Hover Effects**: Hover over charts and cards for additional details
5. **Sorting**: Click table headers to sort data

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# Restart server
npm run dev
```

### Module Not Found Error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Styling Issues
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

## 📞 Support

For questions or issues:
1. Check the main README.md for detailed documentation
2. Review the code comments in each module
3. Check the console for any error messages

---

**🎉 Congratulations! Your MberaTex MES system is fully operational.**

**Start exploring and optimizing your textile production! 🧵**

