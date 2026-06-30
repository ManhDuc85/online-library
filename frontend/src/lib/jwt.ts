import {jwtDecode} from 'jwt-decode';

/** Node/undici reject `Authorization` values containing control chars or non-Latin-1 in some setups. */
export function sanitizeAccessToken(token: unknown): string | null {
  if (typeof token !== 'string') return null;
  const cleaned = token.trim().replace(/[\u0000-\u001F\u007F]/g, '');
  if (!cleaned) return null;
  if (!/^[\x20-\x7E]+$/.test(cleaned)) return null;
  return cleaned;
}

export function verifyToken(token: string | undefined) {
  if (!token) {
    return {isAuth: false};
  }

  try {
    const decodedToken = jwtDecode(token);
    const currentTime = Date.now() / 1000;

    if (decodedToken.exp && decodedToken.exp < currentTime) {
      return {isAuth: false};
    }

    return {isAuth: true};
  } catch (error) {
    return {isAuth: false};
  }
}
