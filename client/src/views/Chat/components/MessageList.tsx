
import { useEffect, useRef } from 'react';
import { Message } from '@/types';

interface Props {
  messages: Message[];
  currentUser: string;
}

export default function MessageList({ messages, currentUser }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-slate-400 text-sm">No messages yet — say hello!</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4 bg-slate-50">
      {messages.map((msg) => {
        const mine = msg.username === currentUser;
        return (
          <div key={msg.id} className={`flex flex-col max-w-[85%] sm:max-w-[65%] ${mine ? 'self-end items-end' : 'self-start items-start'}`}>
            <div className={`flex items-baseline gap-2 mb-1 ${mine ? 'flex-row-reverse' : ''}`}>
              <span className={`text-xs font-semibold ${mine ? 'text-indigo-600' : 'text-slate-600'}`}>
                {msg.username}
              </span>
              <span className="text-xs text-slate-400">
                {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
              </span>
            </div>
            <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap break-words ${
              mine
                ? 'bg-indigo-600 text-white rounded-tr-sm'
                : 'bg-white text-slate-800 border border-slate-200 rounded-tl-sm'
            }`}>
              {msg.body}
            </div>
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
