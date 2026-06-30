import {NextResponse} from 'next/server';
import {cookies} from 'next/headers';
import axios from 'axios';

export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get('refreshToken')?.value;

  if (!refreshToken) {
    return NextResponse.json({error: 'No refresh token'}, {status: 401});
  }

  try {
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3000';
    const res = await axios.post(`${backendUrl}/users/refresh-token`, {refreshToken});

    return NextResponse.json({accessToken: res.data.accessToken});
  } catch (error) {
    cookieStore.delete('refreshToken');
    return NextResponse.json({error: 'Session expired'}, {status: 401});
  }
}
