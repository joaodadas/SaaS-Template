'use client';

import { useSession } from '@/lib/auth-client';
import { ChatInput } from '@/components/chat-input';
import { useState } from 'react';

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

      <div className="w-full max-w-2xl">
        <ChatInput value={message} onChange={setMessage} />

        {/* Suggestion chips */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s.label}
              className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-medium text-gray-600 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)] transition-colors hover:border-gray-300 hover:bg-gray-50"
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
