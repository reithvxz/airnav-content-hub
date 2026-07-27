import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) return new TextEncoder().encode('fallback_secret_for_build');
  return new TextEncoder().encode(secret);
};

const verifyToken = async (token: string) => {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return payload;
  } catch (error) {
    return null;
  }
};

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('session')?.value;
  const url = request.nextUrl.clone();
  
  const publicPaths = ['/login', '/api/auth/login'];
  
  if (publicPaths.some(p => url.pathname.startsWith(p))) {
    if (token) {
      const payload = await verifyToken(token);
      if (payload) {
        url.pathname = `/${payload.role}`;
        return NextResponse.redirect(url);
      }
    }
    return NextResponse.next();
  }

  if (!token) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  const payload = await verifyToken(token);
  if (!payload) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  // Role based authorization
  const role = payload.role as string;
  if (url.pathname === '/') {
    url.pathname = `/${role}`;
    return NextResponse.redirect(url);
  }

  if (url.pathname.startsWith('/employee') && role !== 'employee') {
    url.pathname = `/${role}`;
    return NextResponse.redirect(url);
  }
  if (url.pathname.startsWith('/sekretaris') && role !== 'sekretaris') {
    url.pathname = `/${role}`;
    return NextResponse.redirect(url);
  }
  if (url.pathname.startsWith('/ketua') && role !== 'ketua') {
    url.pathname = `/${role}`;
    return NextResponse.redirect(url);
  }
  if (url.pathname.startsWith('/viewer') && role !== 'viewer') {
    url.pathname = `/${role}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/upload).*)'],
};
