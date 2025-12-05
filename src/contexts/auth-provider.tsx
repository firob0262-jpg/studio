"use client";

import type { User } from '@/lib/types';
import React, { createContext, useContext, useState, useMemo, type ReactNode } from 'react';

const ADMIN_EMAILS = ['admin@pharmaconnect.com', 'pharmacien@email.com'];

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (asAdmin: boolean) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (asAdmin: boolean) => {
    if (asAdmin) {
      setUser({
        name: 'Dr. Marie Dupont',
        email: 'admin@pharmaconnect.com',
        avatarUrl: 'https://i.pravatar.cc/150?u=admin@pharmaconnect.com',
      });
    } else {
      setUser({
        name: 'Jean Client',
        email: 'jean.client@email.com',
        avatarUrl: 'https://i.pravatar.cc/150?u=jean.client@email.com',
      });
    }
  };

  const logout = () => {
    setUser(null);
  };
  
  const isAdmin = useMemo(() => user ? ADMIN_EMAILS.includes(user.email) : false, [user]);

  const value = useMemo(() => ({
    user,
    isAdmin,
    login,
    logout,
  }), [user, isAdmin]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
