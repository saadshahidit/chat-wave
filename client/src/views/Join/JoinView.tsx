import { useState } from 'react';
import http from '@/lib/http';
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from '@/config';
import Input from '@/components/Input';
import Button from '@/components/Button';

interface Props {
  onJoin: (username: string, token: string) => void;
}

const features = [
  { icon: '⚡', label: 'Instant messaging', desc: 'Messages delivered in real time via WebSockets' },
  { icon: '🏠', label: 'Multiple rooms', desc: 'Join existing rooms or create your own' },
  { icon: '👥', label: 'Live presence', desc: 'See who is online in each room' },
];

type Mode = 'login' | 'register';

export default function JoinScreen({ onJoin }: Props) {
  const [mode, setMode] = useState<Mode>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const switchMode = (m: Mode) => {
    setMode(m);
    setError('');
    setPassword('');
    setConfirm('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register' && password !== confirm) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const { data } = await http.post<{ token: string; username: string }>(endpoint, { username, password });
      onJoin(data.username, data.token);
    } catch (err: any) {
      setError(err.response?.data?.error ?? 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row w-full min-h-full md:h-full overflow-y-auto md:overflow-hidden">

      {/* Branding — top on mobile, left panel on desktop */}
      <div className="flex flex-col px-8 py-10 md:px-14 md:py-14 md:flex-1 bg-indigo-600">
        <div className="flex items-center gap-2.5 mb-8 md:mb-16">
          <span className="text-2xl">🌊</span>
          <span className="text-xl font-bold text-white tracking-tight">{APP_NAME}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
          {APP_TAGLINE.split(',')[0]},<br />{APP_TAGLINE.split(',')[1].trim()}
        </h1>
        <p className="text-indigo-200 text-sm leading-relaxed mb-8 md:mb-14 max-w-xs">
          {APP_DESCRIPTION}
        </p>

        <div className="flex flex-col gap-5 md:gap-7">
          {features.map((f) => (
            <div key={f.label} className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-xl bg-indigo-500 flex items-center justify-center shrink-0 text-lg">
                {f.icon}
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-0.5">{f.label}</p>
                <p className="text-indigo-200 text-xs leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Form — bottom on mobile, right panel on desktop */}
      <div className="flex flex-col justify-center w-full md:w-[420px] md:shrink-0 px-6 md:px-14 py-10 md:py-0 bg-white md:border-l border-slate-100">

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-slate-100 rounded-xl mb-8">
          <button
            onClick={() => switchMode('login')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition cursor-pointer border-none ${
              mode === 'login' ? 'bg-white text-slate-800 shadow-sm' : 'bg-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Log in
          </button>
          <button
            onClick={() => switchMode('register')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition cursor-pointer border-none ${
              mode === 'register' ? 'bg-white text-slate-800 shadow-sm' : 'bg-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Sign up
          </button>
        </div>

        <h2 className="text-slate-800 font-bold text-xl mb-1.5">
          {mode === 'login' ? 'Welcome back' : 'Create an account'}
        </h2>
        <p className="text-slate-400 text-sm mb-8">
          {mode === 'login' ? 'Sign in to continue chatting' : 'Pick a username and get started'}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            maxLength={32}
            autoFocus
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {mode === 'register' && (
            <Input
              type="password"
              placeholder="Confirm password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          )}

          {error && <p className="text-red-500 text-xs px-1">{error}</p>}

          <Button
            type="submit"
            disabled={loading || !username.trim() || !password}
            className="w-full py-3 mt-1"
          >
            {loading ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
          </Button>
        </form>

      </div>

    </div>
  );
}
