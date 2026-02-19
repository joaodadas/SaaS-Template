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
    console.log('🔵 [AuthGuard] Iniciando verificação de JWT...');
    
    const authHeader = this.request.headers.get('Authorization');
    console.log('🔵 [AuthGuard] Header Authorization:', authHeader ? 'Presente' : 'Ausente');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      console.log('❌ [AuthGuard] Token não encontrado no header\n');
      return {
        authorized: false,
        response: Response.json(
          { error: 'Token não encontrado' },
          { status: 401 },
        ),
      };
    }

    const token = authHeader.slice(7);
    console.log('🔵 [AuthGuard] Token extraído (primeiros 20 chars):', token.substring(0, 20) + '...');

    try {
      console.log('🔍 [AuthGuard] Verificando assinatura com JWKS...');
      const { payload } = await jwtVerify(token, JWKS, {
        issuer: process.env.BETTER_AUTH_URL,
        audience: process.env.BETTER_AUTH_URL,
      });
      
      console.log('✅ [AuthGuard] JWT válido!');
      console.log('✅ [AuthGuard] User ID:', payload.id);
      console.log('✅ [AuthGuard] Email:', payload.email);
      console.log('✅ [AuthGuard] Subscription Status:', payload.stripeSubscriptionStatus || 'não informado');
      
      return { authorized: true, user: payload };
    } catch (err) {
      let errorMessage = 'Erro ao verificar token';
      if (err instanceof errors.JWTExpired) {
        console.log('⏰ [AuthGuard] JWT expirado\n');
        errorMessage = 'Token expirado';
      } else if (err instanceof errors.JWTInvalid) {
        console.log('❌ [AuthGuard] JWT inválido\n');
        errorMessage = 'Token inválido';
      } else {
        console.log('❌ [AuthGuard] Erro desconhecido:', err);
      }

      return {
        authorized: false,
        response: Response.json({ error: errorMessage }, { status: 401 }),
      };
    }
  }

  async verifySubscription() {
    console.log('\n🟣 [AuthGuard] Iniciando verificação de Subscription...');
    
    const authResult = await this.verifyJWT();
    
    if (!authResult.authorized) {
      console.log('❌ [AuthGuard] JWT falhou, abortando verificação de subscription\n');
      return authResult;
    }
    
    const { user } = authResult;
    console.log('✅ [AuthGuard] JWT OK, verificando subscription...');
    
    const status = user?.stripeSubscriptionStatus as string;
    console.log('🔍 [AuthGuard] Status da subscription:', status || 'undefined');
    console.log('🔍 [AuthGuard] Expiration Date:', user?.stripeSubscriptionExpirationDate || 'não informado');

    if (!status || (status !== 'active' && status !== 'trialing')) {
      console.log('❌ [AuthGuard] Subscription inativa ou inexistente');
      console.log('❌ [AuthGuard] Bloqueando acesso (403)\n');
      
      return {
        authorized: false,
        response: Response.json(
          { error: 'Usuário não possui uma assinatura ativa' },
          { status: 403 },
        ),
      };
    }
    
    console.log('✅ [AuthGuard] Subscription ativa!');
    console.log('✅ [AuthGuard] Plano:', status);
    console.log('✅ [AuthGuard] Acesso liberado\n');
    
    return { authorized: true, user };
  }
}

export { AuthGuard };
