'use client';

import { useSession } from '@/lib/auth-client';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Paperclip, Mic, ArrowUp, ChevronDown } from 'lucide-react';

const suggestions = [
  { label: 'Summary', icon: '⊕' },
  { label: 'Code', icon: '</>' },
  { label: 'Design', icon: '◈' },
  { label: 'Research', icon: '⊕' },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
}

export default function Dashboard() {
  const { data: session } = useSession();
  const [message, setMessage] = useState('');

  const firstName = session?.user?.name?.split(' ')[0] ?? 'there';
  const greeting = getGreeting();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pb-12">
      <style>{`
        @keyframes orb-float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-10px) scale(1.05); }
        }
        @keyframes orb-glow {
          0%, 100% { opacity: 0.8; filter: blur(4px); }
          50% { opacity: 1; filter: blur(8px); }
        }
        .orb-wrapper { animation: orb-float 4s ease-in-out infinite; }
        .orb-body { animation: orb-glow 4s ease-in-out infinite; }
      `}</style>

      {/* Orb */}
      <div className="orb-wrapper relative mb-8 h-28 w-28">
        <div
          className="orb-body absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 40% 35%, #93c5fd 0%, #3b82f6 40%, #1d4ed8 70%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-2 rounded-full opacity-60"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.7) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Greeting */}
      <div className="mb-8 text-center">
        <h1 className="text-[2rem]  leading-tight tracking-tight text-gray-800">
          {greeting}, {firstName}
        </h1>
        <h2 className="text-[2rem]  leading-tight tracking-tight">
          How Can I{' '}
          <span
            style={{
              background: 'linear-gradient(90deg, #60a5fa, #1d4ed8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Assist You Today?
          </span>
        </h2>
      </div>

      {/* Chat Input — outer card (fundo cinza) + inner card (branco) sobrepostos */}
      <div className="w-full max-w-2xl">
        {/* Outer card — camada de fundo cinza */}
        <Card className="gap-0 p-1 bg-[#efefef]">
          {/* Upgrade hint — fora do inner card, no topo */}
          <div className="flex items-center gap-1.5 px-2 pb-2 pt-0.5">
            <span className="text-[11px] text-gray-400">
              Use our faster AI on Pro Plan
            </span>
            <span className="text-[11px] text-gray-300">·</span>
            <button className="text-[11px] font-medium text-gray-500 hover:text-gray-700 transition-colors">
              Upgrade
            </button>
          </div>

          {/* Inner card — camada branca elevada por cima */}
          <Card className="gap-0 p-0 overflow-hidden bg-white rounded-lg">
            {/* Text area */}
            <div className="px-4 pt-4 pb-2">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask me anything..."
                rows={3}
                className="w-full resize-none bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
              />
            </div>

            {/* Bottom bar */}
            <div className="flex items-center justify-between px-3 pb-3">
              <div className="flex items-center gap-2">
                {/* Attachment */}
                <button className="flex h-7 w-7 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
                  <Paperclip size={15} />
                </button>

                {/* Model selector */}
                <button className="flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 hover:border-gray-300 transition-colors">
                  <span className="text-[10px]">🌐</span>
                  Claude 3.5 Sonnet
                  <ChevronDown size={11} className="text-gray-400" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {/* Mic */}
                <button className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
                  <Mic size={14} />
                </button>

                {/* Send */}
                <Button
                  size="icon"
                  disabled={!message.trim()}
                  className="h-7 w-7 rounded-full bg-gray-800 hover:bg-gray-900 disabled:bg-gray-200"
                >
                  <ArrowUp size={13} className="text-white" />
                </Button>
              </div>
            </div>
          </Card>
        </Card>

        {/* Suggestion chips */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s.label}
              className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-medium text-gray-600 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)] hover:border-gray-300 hover:bg-gray-50 transition-colors"
            >
              <span className="text-[10px] text-gray-400">{s.icon}</span>
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
