// middleware.ts (in your project root)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Get token from cookies
  const token = request.cookies.get('auth_token')?.value;
  const isAuthenticated = !!token;

  console.log('=== MIDDLEWARE ===');
  console.log('Path:', path);
  console.log('Authenticated:', isAuthenticated);
  console.log('==================');

  // Public routes (no auth required)
  const isPublicRoute = path === '/' || path === '/login' || path === '/register';
  
  // Protected routes (auth required)
  const isProtectedRoute = path.startsWith('/dashboard');

  // If trying to access protected route without auth
  if (!isAuthenticated && isProtectedRoute) {
    console.log('→ Redirecting to login (protected route)');
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If authenticated and trying to access login/register
  if (isAuthenticated && (path === '/login' || path === '/register')) {
    console.log('→ Redirecting to dashboard (already authenticated)');
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Allow access
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/login',
    '/register',
    '/dashboard/:path*',
  ],
};