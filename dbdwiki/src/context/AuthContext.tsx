import React, { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { UserProfile } from '../types/auth';
import { getMyProfile } from '../services/authService';

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserProfile | null;
  login: (token: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  updateUser: (updatedData: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('jwt_token');
      if (token) {
        try {
          const profile = await getMyProfile();
          setUser(profile);
        } catch (error) {
          console.error("Sessão inválida, limpando token.", error);
          localStorage.removeItem('jwt_token');
        }
      }
      setIsLoading(false);
    };
    loadUser();
  }, []);

  const login = async (token: string) => {
    localStorage.setItem('jwt_token', token);
    const profile = await getMyProfile();
    setUser(profile);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('jwt_token');
  };

  const updateUser = (updatedData: Partial<UserProfile>) => {
    setUser(currentUser => currentUser ? { ...currentUser, ...updatedData } : null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, login, logout, isLoading, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};