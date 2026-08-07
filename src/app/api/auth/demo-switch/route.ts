import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/auth/demo-switch?role=ADMIN|AFFILIATE
 *
 * Sets the demo-role cookie and redirects to the appropriate dashboard.
 * Only works when DEMO_MODE=true.
 */
export async function GET(request: NextRequest) {
  if (process.env.DEMO_MODE !== 'true') {
    return NextResponse.json(
      { error: 'Demo mode is not enabled' },
      { status: 403 }
    );
  }

  const role = request.nextUrl.searchParams.get('role')?.toUpperCase() || 'ADMIN';

  if (role !== 'ADMIN' && role !== 'AFFILIATE') {
    return NextResponse.json(
      { error: 'Invalid role. Use ADMIN or AFFILIATE.' },
      { status: 400 }
    );
  }

  const redirectUrl = role === 'AFFILIATE' ? '/affiliate' : '/admin';
  const response = NextResponse.redirect(new URL(redirectUrl, request.url));

  response.cookies.set('demo-role', role, {
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    sameSite: 'lax',
  });

  return response;
}
