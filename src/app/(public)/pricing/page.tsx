'use client';

import { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Check } from 'lucide-react';

const plans = [
  {
    id: 'basic' as const,
    name: 'Basic',
    description:
      'Ideal for individuals getting started with AI financial insights.',
    price: { monthly: 29, annual: 25 },
    features: [
      '20 queries/month',
      'Daily refresh',
      'GPT-4o',
      '1 report/month',
      'Support via email',
    ],
    models: ['GPT-4o'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    id: 'pro' as const,
    name: 'Pro',
    description:
      'For power users who need deeper analysis and unlimited access.',
    price: { monthly: 79, annual: 67 },
    features: [
      'Unlimited queries',
      'Real-time refresh',
      'GPT-4o + Claude + Gemini',
      'Unlimited reports',
      'Priority support',
    ],
    models: ['GPT-4o', 'Claude', 'Gemini'],
    cta: '7 days free',
    highlight: true,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);

  async function handleSubscribe(plan: 'basic' | 'pro') {
    setLoading(plan);
    try {
      await authClient.subscription.upgrade({
        plan,
        annual,
        successUrl: `${window.location.origin}/dashboard`,
        cancelUrl: `${window.location.origin}/pricing`,
      });
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f5f5f5] px-4 py-16">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-800">
          Simple, transparent pricing
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Choose the plan that fits your needs. Upgrade or cancel anytime.
        </p>
      </div>

      <div className="flex items-center justify-center gap-8">
        {plans.map((plan) => {
          const price = annual ? plan.price.annual : plan.price.monthly;

          return (
            <Card
              key={plan.id}
              className="relative flex w-72 flex-col justify-between p-6"
            >
              <div className="flex flex-col gap-2">
                <CardHeader className="p-0 pb-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-800">
                      {plan.name}
                    </p>

                    {plan.highlight && (
                      <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[9px] font-semibold text-blue-700">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-gray-400">
                    {plan.description}
                  </p>
                </CardHeader>

                <CardContent className="p-0">
                  {/* Price */}
                  <div className="mb-3 flex items-end gap-1">
                    <span className="text-sm text-gray-400">$</span>
                    <span className="text-4xl font-bold leading-none text-gray-800">
                      {price}
                    </span>
                    <span className="mb-0.5 text-xs text-gray-400">/month</span>
                  </div>

                  {/* Annual toggle */}
                  <button
                    onClick={() => setAnnual((v) => !v)}
                    className="mb-5 flex items-center gap-2"
                  >
                    <div
                      className={`relative h-4 w-7 rounded-full transition-colors ${
                        annual ? 'bg-gray-800' : 'bg-gray-300'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-transform ${
                          annual ? 'translate-x-3' : 'translate-x-0.5'
                        }`}
                      />
                    </div>
                    <span className="text-[11px] text-gray-500">
                      Annual plan
                    </span>
                    <span className="text-[11px] font-semibold text-blue-600">
                      15% OFF
                    </span>
                  </button>

                  {/* Features */}
                  <ul className="mb-5 space-y-2">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs text-gray-600"
                      >
                        <Check size={12} className="shrink-0 text-gray-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* AI model badges */}
                  <div className="mb-6 flex flex-wrap gap-1.5">
                    {plan.models.map((model) => (
                      <span
                        key={model}
                        className="rounded-full border border-gray-200 px-2.5 py-0.5 text-[11px] text-gray-500"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </div>

              <Button
                onClick={() => handleSubscribe(plan.id)}
                disabled={loading === plan.id}
                variant={plan.highlight ? 'default' : 'outline'}
                className={`w-full ${
                  plan.highlight ? 'bg-gray-800 hover:bg-gray-900' : ''
                }`}
              >
                {loading === plan.id ? 'Redirecionando...' : plan.cta}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
