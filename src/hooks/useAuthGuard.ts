// src/hooks/useAuthGuard.ts
import {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import {jwtDecode} from 'jwt-decode';

export const useAuthGuard = (isRedirect: boolean = true) => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');

    const removeToken = () => {
      localStorage.removeItem('token');
      if (isRedirect) {
        router.push('/');
      }
    }

    if (!token) {
      return;
    }

    try {
      const decodedToken = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      console.log(decodedToken.exp);
      if (decodedToken.exp && decodedToken.exp < currentTime) {
        removeToken();
      } else {
        setIsAuthenticated(true);
      }
    } catch (error) {
      removeToken();
    }

  }, [router]);

  return isAuthenticated;
};
