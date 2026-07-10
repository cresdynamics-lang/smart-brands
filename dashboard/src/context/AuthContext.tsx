import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, UserRole } from '../types';
import { ROLE_HOME } from '../config/navigation';

interface AuthContextValue {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  homePath: string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_USERS: Record<UserRole, User> = {
  DIRECTOR: { id: '1', name: 'Paul Mwangi', email: 'paul@smartbrands.co.ke', role: 'DIRECTOR' },
  CFO: { id: '2', name: 'Fred Ochieng', email: 'fred@smartbrands.co.ke', role: 'CFO' },
  SALES_REP: { id: '3', name: 'Sarah Kimani', email: 'sarah@smartbrands.co.ke', role: 'SALES_REP' },
  SUPPLY_CHAIN: { id: '4', name: 'James Otieno', email: 'james@smartbrands.co.ke', role: 'SUPPLY_CHAIN' },
  LOGISTICS: { id: '5', name: 'David Wanjala', email: 'david@smartbrands.co.ke', role: 'LOGISTICS' },
  MERCHANDISER: { id: '6', name: 'Grace Njeri', email: 'grace@smartbrands.co.ke', role: 'MERCHANDISER' },
  HR: { id: '7', name: 'Esther Wanjiku', email: 'esther@smartbrands.co.ke', role: 'HR' },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: UserRole) => setUser(DEMO_USERS[role]);
  const logout = () => setUser(null);
  const homePath = user ? ROLE_HOME[user.role] : '/login';

  return (
    <AuthContext.Provider value={{ user, login, logout, homePath }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
