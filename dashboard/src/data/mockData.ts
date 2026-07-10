import type { DispatchStatus, FieldFlag, OrderStatus } from '../types';

export type PaymentStatus = 'Unpaid' | 'Partial' | 'Paid' | 'Overdue';

export const orders = [
  { id: 'ORD-1042', customer: 'Nakumatt Westlands', customerId: 'C001', amount: 245000, status: 'Confirmed' as OrderStatus, paymentStatus: 'Unpaid' as PaymentStatus, date: '2026-07-10' },
  { id: 'ORD-1041', customer: 'Quickmart Karen', customerId: 'C002', amount: 89000, status: 'Dispatched' as OrderStatus, paymentStatus: 'Unpaid' as PaymentStatus, date: '2026-07-10' },
  { id: 'ORD-1040', customer: 'Chandarana Lavington', customerId: 'C003', amount: 312000, status: 'Delivered' as OrderStatus, paymentStatus: 'Partial' as PaymentStatus, date: '2026-07-09' },
  { id: 'ORD-1039', customer: 'Tuskys Mombasa Rd', customerId: 'C001', amount: 156000, status: 'Invoiced' as OrderStatus, paymentStatus: 'Overdue' as PaymentStatus, date: '2026-07-09' },
  { id: 'ORD-1038', customer: 'Naivas Thika', customerId: 'C004', amount: 420000, status: 'Paid' as OrderStatus, paymentStatus: 'Paid' as PaymentStatus, date: '2026-07-08' },
  { id: 'ORD-1037', customer: 'Carrefour Junction', customerId: 'C005', amount: 178000, status: 'Draft' as OrderStatus, paymentStatus: 'Unpaid' as PaymentStatus, date: '2026-07-08' },
];

export const customers = [
  { id: 'C001', name: 'Nakumatt Westlands', creditLimit: 500000, balance: 380000, orders: 24 },
  { id: 'C002', name: 'Quickmart Karen', creditLimit: 300000, balance: 120000, orders: 18 },
  { id: 'C003', name: 'Chandarana Lavington', creditLimit: 400000, balance: 395000, orders: 31 },
  { id: 'C004', name: 'Naivas Thika', creditLimit: 600000, balance: 210000, orders: 42 },
  { id: 'C005', name: 'Carrefour Junction', creditLimit: 350000, balance: 340000, orders: 15 },
];

export const customerStatements: Record<string, { date: string; type: string; ref: string; debit: number; credit: number; balance: number }[]> = {
  C003: [
    { date: '2026-07-01', type: 'Invoice', ref: 'INV-8794', debit: 89000, credit: 0, balance: 395000 },
    { date: '2026-06-28', type: 'Payment', ref: 'PAY-4421', debit: 0, credit: 50000, balance: 306000 },
    { date: '2026-06-15', type: 'Invoice', ref: 'INV-8720', debit: 156000, credit: 0, balance: 356000 },
    { date: '2026-06-01', type: 'Credit Note', ref: 'CN-1102', debit: 0, credit: 12000, balance: 200000 },
  ],
  C001: [
    { date: '2026-07-09', type: 'Invoice', ref: 'INV-8821', debit: 156000, credit: 0, balance: 380000 },
    { date: '2026-07-02', type: 'Payment', ref: 'PAY-4488', debit: 0, credit: 80000, balance: 224000 },
    { date: '2026-06-20', type: 'Invoice', ref: 'INV-8765', debit: 245000, credit: 0, balance: 304000 },
  ],
};

export const salesTargets = {
  monthlyTarget: 2500000,
  closed: 1840000,
  ordersClosed: 18,
  commissionEarned: 92000,
  commissionRate: 5,
};

export const products = [
  { sku: 'SB-001', name: 'Smart Juice 500ml', stock: 4200, price: 85 },
  { sku: 'SB-002', name: 'Smart Water 1L', stock: 8900, price: 45 },
  { sku: 'SB-003', name: 'Smart Snack Bar', stock: 120, price: 120 },
  { sku: 'SB-004', name: 'Smart Energy Drink', stock: 3400, price: 150 },
  { sku: 'SB-005', name: 'Smart Yogurt 250g', stock: 45, price: 95 },
];

export const inventory = [
  { sku: 'SB-001', name: 'Smart Juice 500ml', qty: 4200, batch: 'B-2026-04', expiry: '2026-09-15', daysToExpiry: 67, reorderThreshold: 1000, warehouse: 'Nairobi Main' },
  { sku: 'SB-002', name: 'Smart Water 1L', qty: 8900, batch: 'B-2026-06', expiry: '2027-01-20', daysToExpiry: 194, reorderThreshold: 2000, warehouse: 'Nairobi Main' },
  { sku: 'SB-003', name: 'Smart Snack Bar', qty: 120, batch: 'B-2026-02', expiry: '2026-07-18', daysToExpiry: 8, reorderThreshold: 500, warehouse: 'Mombasa' },
  { sku: 'SB-004', name: 'Smart Energy Drink', qty: 3400, batch: 'B-2026-05', expiry: '2026-11-30', daysToExpiry: 143, reorderThreshold: 800, warehouse: 'Nairobi Main' },
  { sku: 'SB-005', name: 'Smart Yogurt 250g', qty: 45, batch: 'B-2026-03', expiry: '2026-07-22', daysToExpiry: 12, reorderThreshold: 300, warehouse: 'Kisumu' },
  { sku: 'SB-006', name: 'Smart Cereal 400g', qty: 280, batch: 'B-2026-01', expiry: '2026-08-05', daysToExpiry: 26, reorderThreshold: 400, warehouse: 'Nairobi Main' },
];

export const fieldUpdates = [
  { outlet: 'Naivas Thika', time: '2 min ago', flag: 'low stock' as FieldFlag, merchandiser: 'James K.' },
  { outlet: 'Quickmart Karen', time: '8 min ago', flag: 'expiring' as FieldFlag, merchandiser: 'Mary W.' },
  { outlet: 'Tuskys Mombasa Rd', time: '15 min ago', flag: 'damaged' as FieldFlag, merchandiser: 'Peter O.' },
  { outlet: 'Carrefour Junction', time: '22 min ago', flag: 'low stock' as FieldFlag, merchandiser: 'Grace N.' },
  { outlet: 'Chandarana Lavington', time: '31 min ago', flag: 'low stock' as FieldFlag, merchandiser: 'James K.' },
  { outlet: 'Naivas Nakuru', time: '45 min ago', flag: 'expiring' as FieldFlag, merchandiser: 'Mary W.' },
  { outlet: 'Quickmart Kilimani', time: '1 hr ago', flag: 'low stock' as FieldFlag, merchandiser: 'Peter O.' },
  { outlet: 'Tuskys Eldoret', time: '1.5 hr ago', flag: 'damaged' as FieldFlag, merchandiser: 'Grace N.' },
  { outlet: 'Carrefour Two Rivers', time: '2 hr ago', flag: 'expiring' as FieldFlag, merchandiser: 'James K.' },
  { outlet: 'Naivas Kisumu', time: '2.5 hr ago', flag: 'low stock' as FieldFlag, merchandiser: 'Mary W.' },
];

export const distribution = [
  { region: 'Nairobi', driver: 'John M.', deliveries: 42, onTime: 96 },
  { region: 'Coast', driver: 'Ali H.', deliveries: 28, onTime: 89 },
  { region: 'Rift Valley', driver: 'David K.', deliveries: 35, onTime: 94 },
  { region: 'Western', driver: 'Paul W.', deliveries: 22, onTime: 91 },
];

export const dispatches = [
  { id: 'DSP-301', destination: 'Nakumatt Westlands', customer: 'Nakumatt Westlands', items: 12, status: 'Pending Assignment' as DispatchStatus, driver: '', vehicle: '' },
  { id: 'DSP-302', destination: 'Quickmart Karen', customer: 'Quickmart Karen', items: 8, status: 'Assigned' as DispatchStatus, driver: 'John M.', vehicle: 'KBZ 123A' },
  { id: 'DSP-303', destination: 'Naivas Thika', customer: 'Naivas Thika', items: 24, status: 'In Transit' as DispatchStatus, driver: 'David K.', vehicle: 'KCE 456B' },
  { id: 'DSP-304', destination: 'Chandarana Lavington', customer: 'Chandarana Lavington', items: 6, status: 'Delivered' as DispatchStatus, driver: 'John M.', vehicle: 'KBZ 123A' },
  { id: 'DSP-305', destination: 'Carrefour Junction', customer: 'Carrefour Junction', items: 15, status: 'In Transit' as DispatchStatus, driver: 'Ali H.', vehicle: 'KDA 789C' },
];

export const drivers = ['John M.', 'Ali H.', 'David K.', 'Paul W.', 'Unassigned'];
export const vehicles = ['KBZ 123A', 'KCE 456B', 'KDA 789C', 'KBB 321D'];

export const outlets = [
  { id: 'O001', name: 'Naivas Thika', region: 'Central', lastVisit: '3 days ago', health: 72 },
  { id: 'O002', name: 'Quickmart Karen', region: 'Nairobi', lastVisit: '1 day ago', health: 85 },
  { id: 'O003', name: 'Tuskys Mombasa Rd', region: 'Nairobi', lastVisit: '5 days ago', health: 58 },
  { id: 'O004', name: 'Carrefour Junction', region: 'Nairobi', lastVisit: '2 days ago', health: 91 },
  { id: 'O005', name: 'Chandarana Lavington', region: 'Nairobi', lastVisit: '4 days ago', health: 64 },
];

export const visitHistory = [
  { date: '2026-07-07', notes: 'Shelf restocked, 2 damaged units flagged' },
  { date: '2026-06-30', notes: 'Low stock on SB-003, reordered' },
  { date: '2026-06-23', notes: 'Normal visit, all SKUs accounted' },
];

export const employees = [
  { id: 'E001', name: 'Alice Njeri', department: 'Finance', role: 'Accountant', salary: 95000, leavePending: false, expensePending: true },
  { id: 'E002', name: 'Brian Otieno', department: 'Sales', role: 'Sales Rep', salary: 78000, leavePending: true, expensePending: false },
  { id: 'E003', name: 'Catherine Mwangi', department: 'Warehouse', role: 'Inventory Clerk', salary: 65000, leavePending: false, expensePending: false },
  { id: 'E004', name: 'Daniel Kimani', department: 'Logistics', role: 'Dispatch Coordinator', salary: 72000, leavePending: true, expensePending: true },
  { id: 'E005', name: 'Esther Wanjiku', department: 'HR', role: 'HR Officer', salary: 88000, leavePending: false, expensePending: false },
];

export const leaveRequests = [
  { id: 'LV-01', employee: 'Brian Otieno', type: 'Annual Leave', days: 3, from: '2026-07-14', status: 'Manager Approved', payrollImpact: 'Paid leave' },
  { id: 'LV-02', employee: 'Daniel Kimani', type: 'Unpaid Leave', days: 2, from: '2026-07-21', status: 'Pending HR', payrollImpact: 'Salary deduction: KES 4,800' },
];

export const expenseClaims = [
  { id: 'EX-101', employee: 'Alice Njeri', amount: 4500, category: 'Transport', status: 'Manager Approved', receipt: true, routedToFinance: true },
  { id: 'EX-102', employee: 'Daniel Kimani', amount: 8200, category: 'Fuel', status: 'Manager Approved', receipt: true, routedToFinance: true },
  { id: 'EX-103', employee: 'Brian Otieno', amount: 12000, category: 'Client Entertainment', status: 'Pending Manager', receipt: true, routedToFinance: false },
];

export const payrollRun = {
  period: 'July 2026',
  status: 'Pending Finance Disbursement',
  grossTotal: 428000,
  deductions: { paye: 62400, nhif: 8500, nssf: 12800 },
  netTotal: 344300,
  employeeCount: 5,
  submittedBy: 'HR — Esther Wanjiku',
  submittedAt: '2026-07-08',
};

export const notifications = [
  { id: 'N0', type: 'executive', role: 'DIRECTOR', message: 'Credit risk exposure up 12% — 3 accounts near limit', time: '3 min ago', read: false, escalated: false },
  { id: 'N0b', type: 'executive', role: 'DIRECTOR', message: 'Coast region on-time delivery dropped to 89% — below target', time: '45 min ago', read: false, escalated: true },
  { id: 'N1', type: 'credit', role: 'SALES_REP', message: 'Order ORD-1042 blocked — Chandarana Lavington over credit limit by KES 12,000', time: '5 min ago', read: false, escalated: false },
  { id: 'N1b', type: 'sales', role: 'SALES_REP', message: 'Tuskys Mombasa Rd invoice overdue 67 days — visit with caution', time: '20 min ago', read: false, escalated: false },
  { id: 'N2', type: 'stock', role: 'SUPPLY_CHAIN', message: '12 products below reorder threshold', time: '12 min ago', read: false, escalated: false },
  { id: 'N2b', type: 'expiry', role: 'SUPPLY_CHAIN', message: 'SB-003 batch expires in 8 days — low sell-through', time: '1 hr ago', read: true, escalated: false },
  { id: 'N3', type: 'payment', role: 'CFO', message: 'Invoice INV-8821 is now 90 days overdue — escalated to manager', time: '1 hr ago', read: false, escalated: true },
  { id: 'N3b', type: 'payment', role: 'CFO', message: 'Bank reconciliation: 2 unmatched M-Pesa entries', time: '2 hr ago', read: false, escalated: false },
  { id: 'N4', type: 'expiry', role: 'SUPPLY_CHAIN', message: '4 batches expiring within 14 days', time: '2 hr ago', read: true, escalated: false },
  { id: 'N5', type: 'dispatch', role: 'LOGISTICS', message: 'DSP-301 awaiting driver assignment', time: '3 hr ago', read: true, escalated: false },
  { id: 'N5b', type: 'dispatch', role: 'LOGISTICS', message: 'Ali H. — 2 delayed deliveries on Coast route', time: '4 hr ago', read: false, escalated: false },
  { id: 'N6', type: 'hr', role: 'CFO', message: 'Payroll run July 2026 ready for disbursement — KES 344,300', time: '4 hr ago', read: false, escalated: false },
  { id: 'N7', type: 'expense', role: 'CFO', message: '2 expense claims awaiting finance approval (HR routed)', time: '6 hr ago', read: false, escalated: false },
  { id: 'N8', type: 'hr', role: 'HR', message: 'Daniel Kimani — unpaid leave request needs payroll adjustment', time: '30 min ago', read: false, escalated: false },
  { id: 'N8b', type: 'hr', role: 'HR', message: 'NSSF remittance report ready for June 2026', time: '3 hr ago', read: true, escalated: false },
];

export const messagingConfig = {
  whatsapp: { enabled: true, sentToday: 34, types: ['Payment reminders', 'Delivery confirmations'] },
  sms: { enabled: true, sentToday: 12, types: ['Overdue alerts', 'OTP verification'] },
  escalationRules: [
    { trigger: 'Invoice overdue reminder ignored', window: '7 days', action: 'Escalate to Sales Manager + CFO' },
    { trigger: 'Credit block unresolved', window: '24 hours', action: 'Escalate to Finance Director' },
    { trigger: 'Reorder alert unactioned', window: '48 hours', action: 'Escalate to Supply Chain Head' },
  ],
};

export const overdueInvoices = [
  { customer: 'Tuskys Mombasa Rd', invoice: 'INV-8821', amount: 156000, daysOverdue: 67, riskScore: 82 },
  { customer: 'Chandarana Lavington', invoice: 'INV-8794', amount: 89000, daysOverdue: 45, riskScore: 71 },
  { customer: 'Quickmart Kilimani', invoice: 'INV-8756', amount: 42000, daysOverdue: 32, riskScore: 45 },
  { customer: 'Naivas Nakuru', invoice: 'INV-8712', amount: 210000, daysOverdue: 94, riskScore: 91 },
  { customer: 'Carrefour Two Rivers', invoice: 'INV-8698', amount: 67000, daysOverdue: 15, riskScore: 28 },
];

export const cashFlowForecast = [
  { horizon: '7 days', inflow: 1200000, outflow: 890000, projected: 2410000 },
  { horizon: '30 days', inflow: 4800000, outflow: 3200000, projected: 3600000 },
  { horizon: '60 days', inflow: 9200000, outflow: 7100000, projected: 4100000 },
];

export const supplierPayables = [
  { supplier: 'FreshPack Ltd', invoice: 'AP-3301', amount: 420000, dueDate: '2026-07-15', discount: '2% if paid by Jul 12' },
  { supplier: 'DairyCo Kenya', invoice: 'AP-3298', amount: 185000, dueDate: '2026-07-20', discount: null },
  { supplier: 'BeverageSource', invoice: 'AP-3295', amount: 560000, dueDate: '2026-07-12', discount: '1.5% if paid by Jul 10' },
];

export const grossMarginByLine = [
  { line: 'Beverages', revenue: 3520000, cogs: 2112000, margin: 40, trend: 'stable' },
  { line: 'Snacks', revenue: 2340000, cogs: 1638000, margin: 30, trend: 'eroding' },
  { line: 'Dairy', revenue: 1510000, cogs: 1057000, margin: 30, trend: 'stable' },
  { line: 'Other', revenue: 980000, cogs: 735000, margin: 25, trend: 'growing' },
];

export const budgetVsActual = [
  { department: 'Sales', budget: 800000, actual: 845000, variance: 5.6 },
  { department: 'Logistics', budget: 450000, actual: 412000, variance: -8.4 },
  { department: 'Warehouse', budget: 320000, actual: 358000, variance: 11.9 },
  { department: 'Marketing', budget: 200000, actual: 245000, variance: 22.5 },
  { department: 'HR & Admin', budget: 280000, actual: 276000, variance: -1.4 },
];

export const creditOverrideRequests = [
  { id: 'CO-01', order: 'ORD-1042', customer: 'Chandarana Lavington', amount: 245000, overBy: 12000, requestedBy: 'Sarah Kimani', reason: 'Long-standing client, payment expected this week' },
];

export const creditNotes = [
  { id: 'CN-1103', customer: 'Tuskys Mombasa Rd', amount: 8400, reason: 'Damaged goods return', status: 'Pending', inventorySync: true },
  { id: 'CN-1102', customer: 'Chandarana Lavington', amount: 12000, reason: 'Billing dispute', status: 'Applied', inventorySync: false },
];

export const bankReconciliation = [
  { date: '2026-07-10', source: 'M-Pesa', reference: 'QHK7X2AB', systemAmount: 45000, bankAmount: 45000, matched: true },
  { date: '2026-07-09', source: 'Bank Transfer', reference: 'FT26070901', systemAmount: 120000, bankAmount: 118000, matched: false },
  { date: '2026-07-09', source: 'M-Pesa', reference: 'QHJ3M9CD', systemAmount: 28500, bankAmount: 28500, matched: true },
  { date: '2026-07-08', source: 'Cheque', reference: 'CHQ-4421', systemAmount: 210000, bankAmount: null, matched: false },
];

export const revenueByMonth = [
  { month: 'Aug', actual: 8.2, forecast: null },
  { month: 'Sep', actual: 9.1, forecast: null },
  { month: 'Oct', actual: 8.8, forecast: null },
  { month: 'Nov', actual: 10.2, forecast: null },
  { month: 'Dec', actual: 12.4, forecast: null },
  { month: 'Jan', actual: 9.6, forecast: null },
  { month: 'Feb', actual: 10.8, forecast: null },
  { month: 'Mar', actual: 11.2, forecast: null },
  { month: 'Apr', actual: 10.5, forecast: null },
  { month: 'May', actual: 11.8, forecast: null },
  { month: 'Jun', actual: 12.1, forecast: null },
  { month: 'Jul', actual: 8.4, forecast: null },
  { month: 'Aug F', actual: null, forecast: 13.2 },
  { month: 'Sep F', actual: null, forecast: 13.8 },
  { month: 'Oct F', actual: null, forecast: 14.1 },
];

export const purchaseOrders = [
  { id: 'PO-201', supplier: 'FreshPack Ltd', items: 8, status: 'In Transit', eta: '2026-07-14' },
  { id: 'PO-202', supplier: 'DairyCo Kenya', items: 4, status: 'Confirmed', eta: '2026-07-18' },
  { id: 'PO-203', supplier: 'BeverageSource', items: 12, status: 'Delivered', eta: '2026-07-08' },
];

export const suppliers = [
  { name: 'FreshPack Ltd', onTime: 94, qualityFlags: 1, reliabilityScore: 91 },
  { name: 'DairyCo Kenya', onTime: 88, qualityFlags: 0, reliabilityScore: 85 },
  { name: 'BeverageSource', onTime: 97, qualityFlags: 2, reliabilityScore: 93 },
];

export const aiAnalytics = {
  director: {
    revenueOutlook: { mtd: 'KES 8.4M', forecastQ3: 'KES 41.1M', confidence: 84, trend: '+6.2%' },
    strategicRisks: [
      { area: 'Credit Exposure', signal: 'KES 1.4M at risk across 3 key accounts', severity: 'High' },
      { area: 'Coast Distribution', signal: 'On-time rate 89% — 7pts below Nairobi', severity: 'Medium' },
      { area: 'Snacks Margin', signal: 'Margin eroding 3 consecutive months', severity: 'High' },
    ],
    regionPerformance: [
      { region: 'Nairobi', revenue: '+14%', health: 92 },
      { region: 'Coast', revenue: '+3%', health: 71 },
      { region: 'Rift Valley', revenue: '+9%', health: 88 },
      { region: 'Western', revenue: '+6%', health: 85 },
    ],
    executiveActions: [
      'Review credit policy for Chandarana & Naivas Nakuru',
      'Investigate Coast logistics bottleneck',
      'Approve snacks pricing review before Q3',
    ],
  },
  cfo: {
    invoiceRisk: [
      { customer: 'Naivas Nakuru', invoice: 'INV-8712', amount: 210000, predictedDefault: 78, avgPayDays: 72 },
      { customer: 'Tuskys Mombasa Rd', invoice: 'INV-8821', amount: 156000, predictedDefault: 65, avgPayDays: 58 },
    ],
    marginErosion: [
      { line: 'Snacks', monthsShrinking: 3, marginDrop: '30% → 24%', cause: 'Supplier cost increase not passed to pricing' },
      { line: 'Dairy', monthsShrinking: 1, marginDrop: '32% → 30%', cause: 'Promotional discounting in Coast region' },
    ],
    cashFlowPrediction: 'Projected cash shortfall in 45 days if Naivas Nakuru and Tuskys accounts remain unpaid',
    payablesForecast: [
      { week: 'Week 1', due: 420000, discountOpportunity: 8400 },
      { week: 'Week 2', due: 185000, discountOpportunity: 0 },
      { week: 'Week 3-4', due: 560000, discountOpportunity: 8400 },
    ],
  },
  hr: {
    leavePatterns: [
      { department: 'Logistics', avgLeaveDays: 4.2, benchmark: 2.8, risk: 'High turnover signal' },
      { department: 'Sales', avgLeaveDays: 2.1, benchmark: 2.5, risk: 'Normal' },
    ],
    payrollVsRevenue: { payrollGrowth: 8.2, revenueGrowth: 12.4, sustainable: true, headcountCostPct: 14.2 },
    turnoverRisk: [
      { department: 'Warehouse', risk: 'Medium', signal: '3 unplanned absences in 30 days' },
      { department: 'Logistics', risk: 'High', signal: 'Leave usage 50% above benchmark' },
    ],
    staffingForecast: [
      { department: 'Sales', recommendation: 'Stable — no hire needed Q3', confidence: 88 },
      { department: 'Logistics', recommendation: 'Consider +1 coordinator — workload rising', confidence: 76 },
    ],
  },
  sales: {
    pipelineForecast: { expectedClose: 680000, confidence: 81, atRiskDeals: 2 },
    customerPaymentRisk: [
      { customer: 'Tuskys Mombasa Rd', overdue: 67000, visitRisk: 'High', recommendation: 'Collect before new order' },
      { customer: 'Chandarana Lavington', overdue: 0, visitRisk: 'Medium', recommendation: 'Near credit limit — upsell cautiously' },
    ],
    commissionProjection: { current: 92000, projected: 118000, targetPct: 74 },
    topOpportunities: [
      { customer: 'Naivas Thika', potential: 420000, probability: 72 },
      { customer: 'Carrefour Junction', potential: 178000, probability: 55 },
    ],
  },
  supplyChain: {
    demand: [
      { sku: 'SB-001', name: 'Smart Juice 500ml', trend: '+12%', confidence: 87 },
      { sku: 'SB-004', name: 'Smart Energy Drink', trend: '+8%', confidence: 82 },
      { sku: 'SB-002', name: 'Smart Water 1L', trend: '+3%', confidence: 91 },
    ],
    expiryRisk: [
      { sku: 'SB-003', name: 'Smart Snack Bar', batch: 'B-2026-02', risk: 'High', daysLeft: 8 },
      { sku: 'SB-005', name: 'Smart Yogurt 250g', batch: 'B-2026-03', risk: 'High', daysLeft: 12 },
    ],
    regionalPerformance: [
      { sku: 'SB-001', name: 'Smart Juice 500ml', nairobi: '+18%', mombasa: '-12%', action: 'Redistribute stock from Coast to Nairobi' },
      { sku: 'SB-004', name: 'Smart Energy Drink', nairobi: '+8%', mombasa: '+22%', action: 'Increase Mombasa reorder' },
    ],
    supplierReliability: [
      { name: 'FreshPack Ltd', score: 91, onTime: 94, stockoutEvents: 1 },
      { name: 'DairyCo Kenya', score: 85, onTime: 88, stockoutEvents: 3 },
    ],
  },
  logistics: {
    routeEfficiency: [
      { route: 'Nairobi CBD', avgDeliveryMins: 42, target: 45, score: 94 },
      { route: 'Coast Highway', avgDeliveryMins: 78, target: 60, score: 72 },
      { route: 'Thika Road', avgDeliveryMins: 38, target: 45, score: 96 },
    ],
    driverPerformance: [
      { driver: 'John M.', onTime: 96, deliveries: 42, aiRating: 'Excellent' },
      { driver: 'Ali H.', onTime: 89, deliveries: 28, aiRating: 'Needs attention' },
    ],
    dispatchForecast: { tomorrowLoad: 18, capacity: 22, bottleneck: 'Coast route — 1 driver short' },
    returnRisk: [
      { customer: 'Tuskys Mombasa Rd', returnRate: '8.2%', signal: 'Above average — check handling' },
    ],
  },
};

/** @deprecated use aiAnalytics */
export const aiForecasts = {
  demand: [
    { sku: 'SB-001', name: 'Smart Juice 500ml', trend: '+12%', confidence: 87 },
    { sku: 'SB-004', name: 'Smart Energy Drink', trend: '+8%', confidence: 82 },
    { sku: 'SB-002', name: 'Smart Water 1L', trend: '+3%', confidence: 91 },
  ],
  expiryRisk: [
    { sku: 'SB-003', name: 'Smart Snack Bar', batch: 'B-2026-02', risk: 'High', daysLeft: 8 },
    { sku: 'SB-005', name: 'Smart Yogurt 250g', batch: 'B-2026-03', risk: 'High', daysLeft: 12 },
    { sku: 'SB-006', name: 'Smart Cereal 400g', batch: 'B-2026-01', risk: 'Medium', daysLeft: 26 },
  ],
  slowMoving: [
    { sku: 'SB-006', name: 'Smart Cereal 400g', daysSinceSale: 45, qty: 280 },
    { sku: 'SB-003', name: 'Smart Snack Bar', daysSinceSale: 32, qty: 120 },
  ],
  cfo: {
    invoiceRisk: [
      { customer: 'Naivas Nakuru', invoice: 'INV-8712', amount: 210000, predictedDefault: 78, avgPayDays: 72 },
      { customer: 'Tuskys Mombasa Rd', invoice: 'INV-8821', amount: 156000, predictedDefault: 65, avgPayDays: 58 },
    ],
    marginErosion: [
      { line: 'Snacks', monthsShrinking: 3, marginDrop: '30% → 24%', cause: 'Supplier cost increase not passed to pricing' },
      { line: 'Dairy', monthsShrinking: 1, marginDrop: '32% → 30%', cause: 'Promotional discounting in Coast region' },
    ],
    cashFlowPrediction: 'Projected cash shortfall in 45 days if Naivas Nakuru and Tuskys accounts remain unpaid',
  },
  hr: {
    leavePatterns: [
      { department: 'Logistics', avgLeaveDays: 4.2, benchmark: 2.8, risk: 'High turnover signal' },
      { department: 'Sales', avgLeaveDays: 2.1, benchmark: 2.5, risk: 'Normal' },
    ],
    payrollVsRevenue: { payrollGrowth: 8.2, revenueGrowth: 12.4, sustainable: true, headcountCostPct: 14.2 },
    turnoverRisk: [
      { department: 'Warehouse', risk: 'Medium', signal: '3 unplanned absences in 30 days' },
      { department: 'Logistics', risk: 'High', signal: 'Leave usage 50% above benchmark' },
    ],
  },
  product: {
    regionalPerformance: [
      { sku: 'SB-001', name: 'Smart Juice 500ml', nairobi: '+18%', mombasa: '-12%', action: 'Redistribute stock from Coast to Nairobi' },
      { sku: 'SB-004', name: 'Smart Energy Drink', nairobi: '+8%', mombasa: '+22%', action: 'Increase Mombasa reorder' },
      { sku: 'SB-003', name: 'Smart Snack Bar', nairobi: '-5%', mombasa: '-15%', action: 'Review pricing / promo strategy' },
    ],
    shelfErosion: [
      { sku: 'SB-003', name: 'Smart Snack Bar', outlet: 'Tuskys Mombasa Rd', shelfShare: '40% → 22%', visits: 4, signal: 'Retailer confidence declining' },
      { sku: 'SB-006', name: 'Smart Cereal 400g', outlet: 'Naivas Thika', shelfShare: '60% → 45%', visits: 3, signal: 'Competitor gaining space' },
    ],
    supplierReliability: [
      { name: 'FreshPack Ltd', score: 91, onTime: 94, stockoutEvents: 1 },
      { name: 'DairyCo Kenya', score: 85, onTime: 88, stockoutEvents: 3 },
      { name: 'BeverageSource', score: 93, onTime: 97, stockoutEvents: 0 },
    ],
  },
};

export const creditRiskCustomers = [
  { name: 'Chandarana Lavington', limit: 400000, balance: 395000, utilization: 98, status: 'Near Limit' },
  { name: 'Carrefour Junction', limit: 350000, balance: 340000, utilization: 97, status: 'Near Limit' },
  { name: 'Naivas Nakuru', limit: 500000, balance: 520000, utilization: 104, status: 'Over Limit' },
  { name: 'Tuskys Mombasa Rd', limit: 300000, balance: 285000, utilization: 95, status: 'Near Limit' },
];

export const statutoryReports = [
  { type: 'PAYE', period: 'June 2026', amount: 62400, status: 'Ready', dueDate: '2026-07-09' },
  { type: 'NHIF/SHIF', period: 'June 2026', amount: 8500, status: 'Ready', dueDate: '2026-07-09' },
  { type: 'NSSF', period: 'June 2026', amount: 12800, status: 'Ready', dueDate: '2026-07-15' },
];

export const roleReports = {
  director: [
    { id: 'DIR-EXEC-001', title: 'Executive Performance Summary', description: 'Revenue, cash, credit risk, and regional KPIs', period: 'July 2026', status: 'Current', rows: [['Metric', 'Value'], ['Revenue MTD', 'KES 8.4M'], ['Cash Position', 'KES 2.1M'], ['Credit Risk', 'KES 1.4M'], ['On-Time Delivery', '93%']] },
    { id: 'DIR-REGION-001', title: 'Regional Performance Report', description: 'Revenue and distribution health by region', period: 'July 2026', status: 'Current', rows: [['Region', 'Revenue', 'Health'], ['Nairobi', '+14%', '92'], ['Coast', '+3%', '71']] },
    { id: 'DIR-FIELD-001', title: 'Field Intelligence Summary', description: 'Outlet health scores and merchandiser flags', period: 'Week 28', status: 'Current', rows: [['Outlet', 'Health', 'Last Flag'], ['Naivas Thika', '72%', 'low stock']] },
  ],
  cfo: [
    { id: 'CFO-CF-001', title: 'Cash Flow & Forecast Report', description: '7/30/60 day projections, receivables and payables', period: 'July 2026', status: 'Current', rows: [['Horizon', 'Inflow', 'Outflow', 'Projected'], ['7 days', '1.2M', '890K', '2.41M']] },
    { id: 'CFO-AR-001', title: 'Accounts Receivable Aging', description: 'Aging buckets with AI default risk scores', period: 'July 2026', status: 'Current', rows: [['Customer', 'Invoice', 'Days', 'Risk'], ['Naivas Nakuru', 'INV-8712', '94', '91%']] },
    { id: 'CFO-MARGIN-001', title: 'Gross Margin by Product Line', description: 'Revenue, COGS, and margin trends', period: 'Q2 2026', status: 'Current', rows: [['Line', 'Revenue', 'Margin', 'Trend'], ['Snacks', '2.34M', '30%', 'eroding']] },
    { id: 'CFO-VAT-001', title: 'KRA VAT Return Export', description: 'VAT collected and ETR sync status', period: 'June 2026', status: 'Ready', rows: [['VAT Collected', 'KES 1.26M'], ['ETR Status', 'Synced']] },
  ],
  sales: [
    { id: 'SALES-ORD-001', title: 'Orders & Pipeline Report', description: 'Order status, payment status, and pipeline value', period: 'July 2026', status: 'Current', rows: [['Order', 'Customer', 'Amount', 'Status', 'Payment'], ['ORD-1042', 'Nakumatt', '245000', 'Confirmed', 'Unpaid']] },
    { id: 'SALES-CUST-001', title: 'Customer Accounts Report', description: 'Credit limits, balances, and overdue accounts', period: 'July 2026', status: 'Current', rows: [['Customer', 'Limit', 'Balance', 'Utilization'], ['Chandarana', '400000', '395000', '98%']] },
    { id: 'SALES-COMM-001', title: 'Commission & Targets Report', description: 'MTD closed vs target and commission earned', period: 'July 2026', status: 'Current', rows: [['Target', 'Closed', 'Commission'], ['2.5M', '1.84M', '92000']] },
  ],
  hr: [
    { id: 'HR-PAY-001', title: 'Payroll Summary Report', description: 'Gross, deductions, and net payable by employee', period: 'July 2026', status: 'Pending Disbursement', rows: [['Employee', 'Gross', 'Net'], ['Alice Njeri', '95000', '77900']] },
    { id: 'HR-LEAVE-001', title: 'Leave & Attendance Report', description: 'Leave requests and payroll impact', period: 'July 2026', status: 'Current', rows: [['Employee', 'Type', 'Days', 'Payroll Impact'], ['Daniel Kimani', 'Unpaid', '2', 'Deduction 4800']] },
    { id: 'HR-STAT-001', title: 'Statutory Remittance Report', description: 'PAYE, NHIF/SHIF, NSSF totals', period: 'June 2026', status: 'Ready', rows: [['Type', 'Amount', 'Due'], ['PAYE', '62400', '2026-07-09']] },
  ],
  supplyChain: [
    { id: 'SC-INV-001', title: 'Inventory Status Report', description: 'Stock levels, expiry, and reorder alerts', period: 'July 2026', status: 'Current', rows: [['SKU', 'Qty', 'Days to Expiry', 'Reorder'], ['SB-003', '120', '8', 'Below threshold']] },
    { id: 'SC-PO-001', title: 'Purchase Orders Report', description: 'Open POs and supplier ETAs', period: 'July 2026', status: 'Current', rows: [['PO', 'Supplier', 'Status', 'ETA'], ['PO-201', 'FreshPack', 'In Transit', '2026-07-14']] },
  ],
  logistics: [
    { id: 'LOG-DSP-001', title: 'Dispatch & Delivery Report', description: 'Today\'s dispatches, status, and driver assignment', period: 'July 10 2026', status: 'Current', rows: [['Dispatch', 'Customer', 'Status', 'Driver'], ['DSP-301', 'Nakumatt', 'Pending', 'Unassigned']] },
    { id: 'LOG-PERF-001', title: 'Route Performance Report', description: 'On-time rates by region and driver', period: 'July 2026', status: 'Current', rows: [['Region', 'Driver', 'On-Time'], ['Nairobi', 'John M.', '96%']] },
  ],
};
