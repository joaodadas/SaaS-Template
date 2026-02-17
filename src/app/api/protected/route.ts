import { AuthGuard } from '@/lib/verifySession';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const guard = new AuthGuard(request);

  const auth = await guard.verifySubscription();
  if (!auth.authorized) return auth.response;

  console.log('===== DEBUG =====');
  console.log('User:', auth.user?.email);
  console.log('Stripe Plan:', auth.user?.stripeSubscriptionStatus);
  console.log('=================');

  return NextResponse.json({
    message: 'Você está autenticado',
    user: {
      id: auth.user?.id,
      name: auth.user?.name,
      email: auth.user?.email,
      stripeSubscriptionStatus: auth.user?.stripeSubscriptionStatus,
    },
  });
}
