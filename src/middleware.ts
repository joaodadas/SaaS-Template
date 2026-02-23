import { NextRequest, NextResponse } from 'next/server';

const publicRoutes = [
  { path: '/sign-in', whenAuthenticated: 'redirectToHome' },
  { path: '/resgister', whenAuthenticated: 'redirectToHome' },
  { path: '/pricing', whenAuthenticated: 'next' },
] as const;

const REDIRECT_WHEN_NOT_AUTHENTICATED = '/sign-in';

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const publicRoute = publicRoutes.find((route) => route.path === path);

  const authToken = request.cookies.get('token');

  if (!authToken && publicRoute) {
    return NextResponse.next();
  }

  if (!authToken && !publicRoute) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = REDIRECT_WHEN_NOT_AUTHENTICATED;

    return NextResponse.redirect(redirectUrl);
  }

  if (
    authToken &&
    publicRoute &&
    publicRoute.whenAuthenticated === 'redirectToHome'
  ) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/dashboard';

    return NextResponse.redirect(redirectUrl);
  }

  if (authToken && !publicRoute) {
    // Verificar se o token não está EXPIRADO
    // Se sim remover cookie e redirecionar para a página de login
    // const jwtResult = await fetch('/api/auth/token', {
    //   credentials: 'include',
    // });
    // console.log('🔍 [Middleware] JWT Result:', jwtResult);
    // const jwtData = (await jwtResult.json()) as { token?: string };
    // console.log('🔍 [Middleware] JWT Data:', jwtData);
    // const token = jwtData?.token;
    // if (token) {
    //   return NextResponse.next();
    // }
    // const redirectUrl = request.nextUrl.clone();
    // redirectUrl.pathname = REDIRECT_WHEN_NOT_AUTHENTICATED;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
