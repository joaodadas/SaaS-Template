import { verifyJWT } from '@/lib/verify-jwt';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { user, error } = await verifyJWT(request);

  if (error || !user) {
    return NextResponse.json(
      { error: error || 'Não autorizado' },
      { status: 401 },
    );
  }

  return NextResponse.json({
    message: 'Você está autenticado',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      stripeCustomerId: user.stripeCustomerId,
    },
  });
}
