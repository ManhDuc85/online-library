import {sanitizeAccessToken} from '@/lib/jwt';
import {globalAccessToken, setGlobalAccessToken} from '@/providers/AuthProvider';
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3000',
  headers: {'Content-Type': 'application/json'},
});

api.interceptors.request.use((config) => {
  const token = sanitizeAccessToken(globalAccessToken);
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  } else {
    config.headers.delete('Authorization');
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401
    if (error.response?.status === 401 && !originalRequest._retry) {
      const url = String(originalRequest?.url ?? '');
      const skipRefresh =
        typeof window === 'undefined' ||
        url.includes('/users/login') ||
        url.includes('/users/signup');

      if (skipRefresh) {
        return Promise.reject(error);
      }

      originalRequest._retry = true; // Try once to refresh the token if not kick out

      try {
        const refreshRes = await axios.post(
          `${window.location.origin}/routes/refresh`,
        );
        const newAccessToken = sanitizeAccessToken(refreshRes.data?.accessToken);
        if (!newAccessToken) {
          throw new Error('Invalid refresh response');
        }

        setGlobalAccessToken(newAccessToken);
        originalRequest.headers.set('Authorization', `Bearer ${newAccessToken}`);

        window.dispatchEvent(
          new CustomEvent('silent-refresh-success', {
            detail: {token: newAccessToken}
          })
        );

        return api(originalRequest);

      } catch (refreshError) {
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
