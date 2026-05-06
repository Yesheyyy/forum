import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from '../types';
import {
  getStoredAuth,
  setStoredAuth,
  clearStoredAuth,
  getUsers,
  saveUsers,
  getPasswords,
  setPassword,
  verifyPassword,
  randomAvatar,
  generateId,
} from '../lib/storage';
import type { LoginFormData, RegisterFormData } from '../lib/schemas';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (data: LoginFormData) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterFormData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = getStoredAuth();
    if (stored) setUser(stored.user);
  }, []);

  const login = useCallback(async (data: LoginFormData): Promise<{ success: boolean; error?: string }> => {
    const users = getUsers();
    const found = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
    if (!found) return { success: false, error: 'No account found with this email.' };

    if (!verifyPassword(data.email.toLowerCase(), data.password)) {
      return { success: false, error: 'Incorrect password. Please try again.' };
    }

    setStoredAuth(found, data.keepLoggedIn ?? false);
    setUser(found);
    return { success: true };
  }, []);

  const register = useCallback(async (data: RegisterFormData): Promise<{ success: boolean; error?: string }> => {
    const users = getUsers();
    if (users.find((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    if (users.find((u) => u.username.toLowerCase() === data.username.toLowerCase())) {
      return { success: false, error: 'This username is already taken.' };
    }

    const newUser: User = {
      id: generateId(),
      username: data.username,
      email: data.email,
      avatar: randomAvatar(),
      joinedAt: new Date().toISOString(),
      bio: data.bio ?? '',
    };

    saveUsers([...users, newUser]);
    setPassword(data.email.toLowerCase(), data.password);

    // Check if password was saved (for demo — no keepLoggedIn on register)
    const passwords = getPasswords();
    console.log('Registered, passwords:', passwords);

    setStoredAuth(newUser, false);
    setUser(newUser);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    clearStoredAuth();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
