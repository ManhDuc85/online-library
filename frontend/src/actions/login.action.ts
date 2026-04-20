'use server';
import {cookies} from 'next/headers';
import api from '@/services/api.service';

export async function loginAction(credentials: any) {
  try {
    const res = await api.post('/users/login', credentials);
    const {accessToken, refreshToken} = res.data;

    const cookieStore = await cookies();
    cookieStore.set('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24, // 1 day
    });

    return {success: true, accessToken};
  } catch (err: any) {
    const message =
      err.response?.data?.error?.message ??
      err.response?.data?.message ??
      err.message ??
      'Login failed';
    return {success: false, error: String(message)};
  }
}
