
import React, { createContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (userId: string, pass: string) => Promise<boolean>;
  signup: (details: Omit<User, 'id'>) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const isAuthenticated = !!user;

  const login = async (userId: string, pass: string): Promise<boolean> => {
    console.log('Attempting login for:', userId, pass);
    // Mock API call
    return new Promise(resolve => {
      setTimeout(() => {
        if (userId === 'user@test.com' && pass === 'password') {
          const loggedInUser: User = {
            id: '123',
            name: 'John Doe',
            email: 'user@test.com',
            phone: '9876543210',
            licenseNumber: 'KA-F-12345'
          };
          setUser(loggedInUser);
          resolve(true);
        } else {
          resolve(false);
        }
      }, 1000);
    });
  };

  const signup = async (details: Omit<User, 'id'>): Promise<boolean> => {
     console.log('Attempting signup for:', details.name);
     return new Promise(resolve => {
       setTimeout(() => {
         const newUser: User = {
           id: Date.now().toString(),
           ...details
         };
         // In a real app, you would save this user. Here we just log it.
         console.log("New user created:", newUser);
         resolve(true);
       }, 1000);
     });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
