import { jwtVerify, createRemoteJWKSet, errors } from 'jose';

const JWKS = createRemoteJWKSet(
  new URL(`${process.env.BETTER_AUTH_URL}/api/auth/jwks`),
);

class AuthGuard {
  private request: Request;

  constructor(request: Request) {
    this.request = request;
  }

  private async verifyJWT() {
    const authHeader = this.request.headers.get('Authorization');
    console.log('===== DEBUG =====');
    console.log('Auth Header:', authHeader);
    console.log('=================');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return {
        authorized: false,
        response: Response.json(
          { error: 'Token não encontrado' },
          { status: 401 },
        ),
      };
    }

    const token = authHeader.slice(7);

    try {
      const { payload } = await jwtVerify(token, JWKS, {
        issuer: process.env.BETTER_AUTH_URL,
        audience: process.env.BETTER_AUTH_URL,
      });
      return { authorized: true, user: payload };
    } catch (err) {
      let errorMessage = 'Erro ao verificar token';
      if (err instanceof errors.JWTExpired) errorMessage = 'Token expirado';
      if (err instanceof errors.JWTInvalid) errorMessage = 'Token inválido';

      return {
        authorized: false,
        response: Response.json({ error: errorMessage }, { status: 401 }),
      };
    }
  }

  async verifySubscription() {
    const { user } = await this.verifyJWT();
    const status = user?.stripeSubscriptionStatus;

    if (!user) {
      return {
        authorized: false,
        response: Response.json(
          { error: 'Usuário não autenticado' },
          { status: 401 },
        ),
      };
    }

    if (status !== 'active' && status !== 'trialing') {
      return {
        authorized: false,
        response: Response.json(
          { error: 'Usuário não possui uma assinatura ativa' },
          { status: 403 },
        ),
      };
    }
    return { authorized: true, user };
  }
}

export { AuthGuard };
