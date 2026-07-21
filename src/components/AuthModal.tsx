import React, { useState } from 'react';
import { LockKeyhole, X } from 'lucide-react';
import { useAuth } from '../auth';

interface AuthModalProps {
  onClose: () => void;
  triggerToast: (title: string, desc: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function AuthModal({ onClose, triggerToast }: AuthModalProps) {
  const { signIn, signUp, configured } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    try {
      if (mode === 'signin') {
        await signIn(email, password);
        triggerToast('Signed in', 'Your VibeCache workspace is now authenticated.', 'success');
      } else {
        const needsConfirmation = await signUp(email, password);
        triggerToast(needsConfirmation ? 'Check your email' : 'Account created', needsConfirmation ? 'Confirm your email address before signing in.' : 'Your VibeCache account is ready.', 'success');
      }
      onClose();
    } catch (error) {
      triggerToast('Authentication failed', error instanceof Error ? error.message : 'Supabase could not complete this request.', 'warning');
    } finally {
      setBusy(false);
    }
  };

  return <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-5 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2"><LockKeyhole className="h-4 w-4" /><span className="text-sm font-semibold">{mode === 'signin' ? 'Sign in to VibeCache' : 'Create your account'}</span></div>
        <button onClick={onClose} className="rounded p-1 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900"><X className="h-4 w-4" /></button>
      </div>
      {!configured ? <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-950 dark:bg-amber-950/30 dark:text-amber-300">Supabase Auth is not configured yet. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env.local`.</div> : <form onSubmit={submit} className="space-y-3">
        <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-md border border-neutral-200 bg-white p-2.5 text-xs dark:border-neutral-800 dark:bg-neutral-900" />
        <input required minLength={6} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password (6+ characters)" className="w-full rounded-md border border-neutral-200 bg-white p-2.5 text-xs dark:border-neutral-800 dark:bg-neutral-900" />
        <button disabled={busy} className="w-full rounded-md bg-neutral-950 px-3 py-2 text-xs font-semibold text-white disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-950">{busy ? 'Working…' : mode === 'signin' ? 'Sign in' : 'Create account'}</button>
      </form>}
      <button onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')} className="mt-4 w-full text-center text-[11px] text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200">{mode === 'signin' ? 'Need an account? Create one' : 'Already have an account? Sign in'}</button>
    </div>
  </div>;
}
