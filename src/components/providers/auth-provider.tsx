"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '@/types';

// Mock users for demonstration
const mockUsers = {
  'user@example.com': { uid: 'user123', email: 'user@example.com', displayName: 'John Doe', photoURL: 'https://i.pravatar.cc/150?u=user123', role: 'user' },
  'admin@example.com': { uid: 'admin456', email: 'admin@example.com', displayName: 'Jane Admin', photoURL: 'https://i.pravatar.cc/150?u=admin456', role: 'admin' },
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string) => Promise<User | null>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for an existing session
    try {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Could not parse user from localStorage", error);
      localStorage.removeItem('currentUser');
    } finally {
      setLoading(false);
    }
  }, []);

  const signIn = async (email: string): Promise<User | null> => {
    setLoading(true);
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const foundUser = mockUsers[email as keyof typeof mockUsers];
        if (foundUser) {
          setUser(foundUser);
          localStorage.setItem('currentUser', JSON.stringify(foundUser));
          resolve(foundUser);
        } else {
          resolve(null);
        }
        setLoading(false);
      }, 1000);
    });
  };

  const signOut = async () => {
    setLoading(true);
    // Simulate API call
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setUser(null);
        localStorage.removeItem('currentUser');
        setLoading(false);
        resolve();
      }, 500);
    });
  };

  const value = { user, loading, signIn, signOut };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
