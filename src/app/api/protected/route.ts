import { AuthGuard } from '@/lib/verifySession';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  console.log('🚀 [API /protected] Requisição recebida');
  console.log('🚀 [API /protected] URL:', request.url);
  console.log('🚀 [API /protected] Method:', request.method);

  const guard = new AuthGuard(request);

  const auth = await guard.verifySubscription();

  if (!auth.authorized && 'response' in auth) {
    console.log('🚫 [API /protected] Acesso negado, retornando erro\n');
    return auth.response;
  }

  console.log('🎉 [API /protected] Acesso autorizado!');
  console.log('🎉 [API /protected] User email:', auth.user?.email);
  console.log(
    '🎉 [API /protected] Subscription:',
    auth.user?.stripeSubscriptionStatus,
  );
  console.log('🎉 [API /protected] Retornando dados do usuário\n');

  return NextResponse.json({
    message: 'Você está autenticado e tem subscription ativa!',
    user: {
      id: auth.user?.id,
      name: auth.user?.name,
      email: auth.user?.email,
      subscriptionStatus: auth.user?.stripeSubscriptionStatus,
      subscriptionExpiration: auth.user?.stripeSubscriptionExpirationDate,
    },
  });
}
