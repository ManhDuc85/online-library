import {verifyToken} from '@/lib/jwt';
import {NextResponse} from 'next/server';
import type {NextRequest} from 'next/server';

const protectedRoutes = ['/upload-book', '/my-library', '/dashboard'];

export function proxy(request: NextRequest) {
  const isProtectedRoute = protectedRoutes.some(route =>
    request.nextUrl.pathname.startsWith(route)
  );

  if (isProtectedRoute) {
    console.log('Access protected route!!');
    const refreshToken = request.cookies.get('refreshToken')?.value;

    const session = verifyToken(refreshToken);

    if (!session.isAuth) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
