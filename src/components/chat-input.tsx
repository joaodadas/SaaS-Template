'use client';

import { Card } from '@/components/ui/card';
import { Surface, SurfaceHeader } from '@/components/ui/surface';
import { Button } from '@/components/ui/button';
import { Paperclip, Mic, ArrowUp, ChevronDown } from 'lucide-react';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function ChatInput({ value, onChange }: ChatInputProps) {
  return (
    <Surface>
      <SurfaceHeader>
        <span className="text-[11px] text-gray-400">
          Use our faster AI on Pro Plan
        </span>
        <span className="text-[11px] text-gray-300">·</span>
        <button className="text-[11px] font-medium text-gray-500 transition-colors hover:text-gray-700">
          Upgrade
        </button>
      </SurfaceHeader>

      <Card className="gap-0 p-0 overflow-hidden">
        {/* Textarea */}
        <div className="px-4 pb-2 pt-4">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Ask me anything..."
            rows={3}
            className="w-full resize-none bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
          />
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-3 pb-3">
          <div className="flex items-center gap-2">
            <button className="flex h-7 w-7 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600">
              <Paperclip size={15} />
            </button>

            <button className="flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:border-gray-300">
              <span className="text-[10px]">🌐</span>
              Claude 3.5 Sonnet
              <ChevronDown size={11} className="text-gray-400" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600">
              <Mic size={14} />
            </button>

            <Button
              size="icon"
              disabled={!value.trim()}
              className="h-7 w-7 rounded-full bg-gray-800 hover:bg-gray-900 disabled:bg-gray-200"
            >
              <ArrowUp size={13} className="text-white" />
            </Button>
          </div>
        </div>
      </Card>
    </Surface>
  );
}
