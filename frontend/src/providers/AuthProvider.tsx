// src/providers/AuthProvider.tsx
'use client';
import {createContext, useContext, useState, ReactNode, useEffect} from 'react';
import {sanitizeAccessToken} from '@/lib/jwt';

export let globalAccessToken: string | null = null;

export const setGlobalAccessToken = (token: string | null) => {
  globalAccessToken = sanitizeAccessToken(token);
};

interface AuthContextType {
  isAuth: boolean;
  setAuthData: (token: string | null) => void;
}

const AuthContext = createContext<AuthContextType>({
  isAuth: false,
  setAuthData: () => { },
});

export function AuthProvider({
  children,
  initialSession
}: {
  children: ReactNode;
  initialSession: {isAuth: boolean};
}) {
  const [isAuth, setIsAuth] = useState(initialSession.isAuth);

  const setAuthData = (token: string | null) => {
    setGlobalAccessToken(token);
    setIsAuth(!!token);
  };

  // Event trigger when token refresh success
  useEffect(() => {
    const handleSilentRefresh = () => {
      setIsAuth(true);
    };

    window.addEventListener('silent-refresh-success', handleSilentRefresh);

    return () => {
      window.removeEventListener('silent-refresh-success', handleSilentRefresh);
    };
  }, []);

  return (
    <AuthContext.Provider value={{isAuth, setAuthData}}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
