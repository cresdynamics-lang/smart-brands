export type UserRole =
  | 'DIRECTOR'
  | 'CFO'
  | 'SALES_REP'
  | 'SUPPLY_CHAIN'
  | 'LOGISTICS'
  | 'MERCHANDISER'
  | 'HR';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export type OrderStatus =
  | 'Draft'
  | 'Confirmed'
  | 'Dispatched'
  | 'Delivered'
  | 'Invoiced'
  | 'Paid';

export type DispatchStatus =
  | 'Pending Assignment'
  | 'Assigned'
  | 'In Transit'
  | 'Delivered';

export type FieldFlag = 'low stock' | 'damaged' | 'expiring';

export interface NavItem {
  label: string;
  path: string;
  section?: string;
}
