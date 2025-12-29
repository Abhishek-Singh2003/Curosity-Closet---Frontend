import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  checkLoginTimeout: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const LOGIN_TIMEOUT = 5 * 60 * 1000; // 5 minutes

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginTime = localStorage.getItem('loginTime');
    
    if (loggedIn && loginTime) {
      const elapsed = Date.now() - parseInt(loginTime);
      if (elapsed > LOGIN_TIMEOUT) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('loginTime');
        return false;
      }
    }
    return loggedIn;
  });

  useEffect(() => {
    if (!isLoggedIn) {
      const appStartTime = localStorage.getItem('appStartTime');
      if (!appStartTime) {
        localStorage.setItem('appStartTime', Date.now().toString());
      }
    }
  }, [isLoggedIn]);

  const checkLoginTimeout = (): boolean => {
    if (isLoggedIn) return true;
    
    const appStartTime = localStorage.getItem('appStartTime');
    if (appStartTime) {
      const elapsed = Date.now() - parseInt(appStartTime);
      return elapsed < LOGIN_TIMEOUT;
    }
    return true;
  };

  const login = (email: string, password: string): boolean => {
    if (email && password) {
      setIsLoggedIn(true);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('loginTime', Date.now().toString());
      localStorage.removeItem('appStartTime');
      return true;
    }
    return false;
  };

  const logout = () => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      localStorage.removeItem(`cart_${userId}`);
    }
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('loginTime');
    localStorage.removeItem('userId');
    localStorage.setItem('appStartTime', Date.now().toString());
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout, checkLoginTimeout }}>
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