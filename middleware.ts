import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isAdminPage = pathname.startsWith('/admin') && pathname !== '/admin';
  const isAdminApi = pathname.startsWith('/api/admin') && pathname !== '/api/admin/login';

  if (!isAdminPage && !isAdminApi) {
    return NextResponse.next();
  }

  const isAuthenticated = req.cookies.get('facilita_admin')?.value === '1';
  if (isAuthenticated) return NextResponse.next();

  if (isAdminApi) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  return NextResponse.redirect(new URL('/admin', req.url));
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*']
};
