import { jwtVerify, createRemoteJWKSet, errors } from 'jose';
const JWKS = createRemoteJWKSet(
  new URL(`${process.env.BETTER_AUTH_URL}/api/auth/jwks`),
);

type VerifyJWTResult = {
  user: Record<string, unknown> | null;
  error: string | null;
};

export async function verifyJWT(request: Request): Promise<VerifyJWTResult> {
  const authHeader = request.headers.get('Authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { user: null, error: 'token not found' };
  }

  const token = authHeader.slice(7);

  try {
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: process.env.BETTER_AUTH_URL,
      audience: process.env.BETTER_AUTH_URL,
    });
    return { user: payload, error: null };
  } catch (err) {
    if (err instanceof errors.JWTExpired) {
      return { user: null, error: 'Token expirado' };
    }
    if (err instanceof errors.JWTInvalid) {
      return { user: null, error: 'Token inválido' };
    }
    return { user: null, error: 'Erro ao verificar token' };
  }
}
