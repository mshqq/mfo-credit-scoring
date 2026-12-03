import { createContext, useState } from 'react';
import type { IAuthContext, ILoginRequest } from '../types/auth';
import { login as loginRequest } from '../api/auth';

export const AuthContext = createContext<IAuthContext | null>(null);
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('access_token'));
  const [isLoading, setIsLoading] = useState(false);
  const logout = () => {
    localStorage.removeItem('access_token');
    setToken(null);
  };

  const login = async (credentials: ILoginRequest) => {
    setIsLoading(true);
    try {
      const data = await loginRequest(credentials);
      localStorage.setItem('access_token', data.access_token);
      setToken(data.access_token);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: Boolean(token), isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
