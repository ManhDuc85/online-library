import {cookies} from 'next/headers';
import {verifyToken} from './jwt';

export async function getServerSession() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get('refreshToken')?.value;

  return verifyToken(refreshToken);
}
