import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type DashboardRole = 'darkstore' | 'production' | 'merch' | 'rider' | 'finance' | 'vendor' | 'warehouse' | 'admin';

interface AuthContextType {
  isAuthenticated: boolean;
  currentRole: DashboardRole | null;
  isSuperAdmin: boolean;
  login: (role: DashboardRole, superAdmin?: boolean) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentRole, setCurrentRole] = useState<DashboardRole | null>(null);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);

  // Load auth state from localStorage on mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('auth');
    if (savedAuth) {
      try {
        const { role, superAdmin } = JSON.parse(savedAuth);
        setCurrentRole(role);
        setIsSuperAdmin(superAdmin || false);
        setIsAuthenticated(true);
      } catch (e) {
        // Invalid saved auth, clear it
        localStorage.removeItem('auth');
      }
    }
  }, []);

  const login = (role: DashboardRole, superAdmin: boolean = false) => {
    setCurrentRole(role);
    setIsSuperAdmin(superAdmin);
    setIsAuthenticated(true);
    localStorage.setItem('auth', JSON.stringify({ role, superAdmin }));
  };

  const logout = () => {
    setCurrentRole(null);
    setIsSuperAdmin(false);
    setIsAuthenticated(false);
    localStorage.removeItem('auth');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, currentRole, isSuperAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

