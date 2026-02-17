import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '@/db';
import * as schema from '@/db/schema';
import { nextCookies } from 'better-auth/next-js';
import { stripe } from '@better-auth/stripe';
import Stripe from 'stripe';
import { jwt, organization } from 'better-auth/plugins';
import { and, eq, inArray } from 'drizzle-orm';

const stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-01-28.clover', // Latest API version as of Stripe SDK v20.0.0
});

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    nextCookies(),
    stripe({
      stripeClient,
      stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET!,
      createCustomerOnSignUp: true,
      subscription: {
        enabled: true,
        plans: [
          {
            name: 'basic',
            priceId: process.env.STRIPE_PRICE_ID_BASIC!,
          },
          {
            name: 'pro',
            priceId: process.env.STRIPE_PRICE_ID_PRO!,
          },
        ],
      },
    }),
    jwt({
      jwt: {
        definePayload: async ({ user }) => {
          const subscription = await db.query.subscription.findFirst({
            where: and(
              eq(schema.subscription.referenceId, user.id),
              inArray(schema.subscription.status, ['active', 'trialing']),
            ),
          });
          console.log('===== DEBUG =====');
          console.log('User:', user);
          console.log('Subscription encontrada:', subscription);
          console.log('=================');
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            stripePlan: subscription?.plan,
            stripeSubscriptionStatus: subscription?.status,
            stripeSubscriptionExpirationDate: subscription?.periodEnd,
          };
        },
      },
    }),
    organization(),
  ],
});
