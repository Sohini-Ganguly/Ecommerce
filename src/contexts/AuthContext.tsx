import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  user: any;
  setUser: React.Dispatch<React.SetStateAction<any>>;
  signOut: () => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call delay
      await new Promise((res) => setTimeout(res, 1000));

      // Dummy authentication check using password to avoid warning
      if (email === 'test@example.com' && password === 'password123') {
        localStorage.setItem('authToken', 'dummy-auth-token');
        setUser({ email });
        return true;
      }

      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = () => {
    localStorage.removeItem('authToken');
    setUser(null);
    navigate('/signup');
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, setUser, signOut, isAuthenticated, login, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
