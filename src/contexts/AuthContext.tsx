import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  phone: string;
  role: 'farmer' | 'buyer' | 'admin';
  verified: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (phone: string, password: string, role: 'farmer' | 'buyer') => Promise<void>;
  register: (name: string, phone: string, password: string, role: 'farmer' | 'buyer') => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('akofresh_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (phone: string, password: string, role: 'farmer' | 'buyer') => {
    // Mock authentication - in production, this would call an API
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: role === 'farmer' ? 'Kwame Mensah' : 'Accra Restaurant Group',
      phone,
      role,
      verified: true,
    };
    
    setUser(mockUser);
    localStorage.setItem('akofresh_user', JSON.stringify(mockUser));
  };

  const register = async (name: string, phone: string, password: string, role: 'farmer' | 'buyer') => {
    // Mock registration
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      phone,
      role,
      verified: false,
    };
    
    setUser(mockUser);
    localStorage.setItem('akofresh_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('akofresh_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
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
