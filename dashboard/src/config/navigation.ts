import type { NavItem, UserRole } from '../types';

export const ROLE_HOME: Record<UserRole, string> = {
  DIRECTOR: '/director/overview',
  CFO: '/finance/dashboard',
  SALES_REP: '/sales/orders',
  SUPPLY_CHAIN: '/supply-chain/inventory',
  LOGISTICS: '/logistics/dispatch',
  MERCHANDISER: '/merchandiser/outlets',
  HR: '/hr/directory',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  DIRECTOR: 'Director',
  CFO: 'CFO',
  SALES_REP: 'Sales Team',
  SUPPLY_CHAIN: 'Supply Chain',
  LOGISTICS: 'Logistics',
  MERCHANDISER: 'Merchandiser',
  HR: 'HR',
};

export const NAV_BY_ROLE: Record<UserRole, NavItem[]> = {
  DIRECTOR: [
    { label: 'Executive Dashboard', path: '/director/overview', section: 'Command Center' },
    { label: 'AI Analytics', path: '/director/analytics', section: 'Intelligence' },
    { label: 'Reports', path: '/director/reports', section: 'Intelligence' },
    { label: 'Stock Levels', path: '/director/stock', section: 'Drill-down' },
    { label: 'Field Intelligence', path: '/director/field', section: 'Drill-down' },
    { label: 'Credit Risk', path: '/director/credit-risk', section: 'Drill-down' },
    { label: 'Notifications', path: '/notifications', section: 'Alerts' },
  ],
  CFO: [
    { label: 'Finance Dashboard', path: '/finance/dashboard', section: 'Overview' },
    { label: 'AI Analytics', path: '/finance/analytics', section: 'Intelligence' },
    { label: 'Reports', path: '/finance/reports', section: 'Intelligence' },
    { label: 'Credit Risk', path: '/director/credit-risk', section: 'Overview' },
    { label: 'Credit Override', path: '/finance/credit-override', section: 'Actions' },
    { label: 'Credit Notes', path: '/finance/credit-notes', section: 'Actions' },
    { label: 'Bank Reconciliation', path: '/finance/reconciliation', section: 'Actions' },
    { label: 'Expense Approvals', path: '/finance/expenses', section: 'HR Sync' },
    { label: 'Payroll Disbursement', path: '/finance/payroll', section: 'HR Sync' },
    { label: 'Notifications', path: '/notifications', section: 'Alerts' },
  ],
  SALES_REP: [
    { label: 'My Orders', path: '/sales/orders', section: 'Sales' },
    { label: 'New Order', path: '/sales/new-order', section: 'Sales' },
    { label: 'Customer Accounts', path: '/sales/customers', section: 'Sales' },
    { label: 'Commission & Targets', path: '/sales/commission', section: 'Sales' },
    { label: 'AI Analytics', path: '/sales/analytics', section: 'Intelligence' },
    { label: 'Reports', path: '/sales/reports', section: 'Intelligence' },
    { label: 'Notifications', path: '/notifications', section: 'Alerts' },
  ],
  SUPPLY_CHAIN: [
    { label: 'Inventory Dashboard', path: '/supply-chain/inventory', section: 'Operations' },
    { label: 'AI Analytics', path: '/supply-chain/analytics', section: 'Intelligence' },
    { label: 'Reports', path: '/supply-chain/reports', section: 'Intelligence' },
    { label: 'Notifications', path: '/notifications', section: 'Alerts' },
  ],
  LOGISTICS: [
    { label: 'Delivery Schedule', path: '/logistics/dispatch', section: 'Operations' },
    { label: 'AI Analytics', path: '/logistics/analytics', section: 'Intelligence' },
    { label: 'Reports', path: '/logistics/reports', section: 'Intelligence' },
    { label: 'Notifications', path: '/notifications', section: 'Alerts' },
  ],
  MERCHANDISER: [
    { label: 'My Outlets', path: '/merchandiser/outlets' },
  ],
  HR: [
    { label: 'Employee Directory', path: '/hr/directory', section: 'People' },
    { label: 'Payroll', path: '/hr/payroll', section: 'Payroll' },
    { label: 'Expense Claims', path: '/hr/expenses', section: 'Claims' },
    { label: 'Leave Management', path: '/hr/leave', section: 'Leave' },
    { label: 'Statutory Compliance', path: '/hr/compliance', section: 'Compliance' },
    { label: 'AI Analytics', path: '/hr/analytics', section: 'Intelligence' },
    { label: 'Reports', path: '/hr/reports', section: 'Intelligence' },
    { label: 'Notifications', path: '/notifications', section: 'Alerts' },
  ],
};

export const SEARCH_ENABLED_ROLES: UserRole[] = ['DIRECTOR', 'CFO', 'SALES_REP'];
