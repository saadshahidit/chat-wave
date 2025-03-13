import { useState } from 'react';
import Button from '@/components/Button';
import Textarea from '@/components/Textarea';

interface Props {
  onSend: (body: string) => void;
}

export default function MessageInput({ onSend }: Props) {
  const [value, setValue] = useState('');

  const submit = () => {
    const body = value.trim();
    if (!body) return;
    onSend(body);
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); submit(); }}
      className="flex items-end gap-3 px-5 py-4 border-t border-slate-200 bg-white shrink-0"
    >
      <Textarea
        placeholder="Type a message…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
        maxLength={500}
        className="flex-1 max-h-28"
      />
      <Button type="submit" disabled={!value.trim()} className="shrink-0">
        Send
      </Button>
    </form>
  );
}
