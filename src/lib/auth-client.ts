import { createAuthClient } from 'better-auth/react';
import { stripeClient } from '@better-auth/stripe/client';
import { jwtClient, organizationClient } from 'better-auth/client/plugins';

export const authClient = createAuthClient({
  plugins: [
    stripeClient({
      subscription: true,
    }),
    jwtClient(),
    organizationClient(),
  ],
});

// Export utilities for easier usage
export const { signIn, signOut, useSession } = authClient;
