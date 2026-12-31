import { useState } from 'react';
import { X, Mail, Lock, User as UserIcon } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLang } from '@/lib/LangContext';
import { GoogleIcon } from '@/components/GoogleIcon';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const { t } = useLang();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  if (!open) return null;

  const signInWithGoogle = async () => {
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    if (error) {
      setError(error.message);
      setBusy(false);
    }
  };

  const submitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setInfo(null);

    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name } },
      });
      if (error) setError(error.message);
      else onClose();
      setBusy(false);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message);
      else onClose();
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div onClick={onClose} className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm" />
      <div className="anim-fade-up relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-card-hover">
        <button
          onClick={onClose}
          aria-label={t.close}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-ink/50 transition-colors hover:bg-primary-50 hover:text-primary-600"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="bg-gradient-to-br from-primary-500 to-primary-700 px-8 pb-8 pt-10 text-center">
          <h2 className="font-display text-2xl font-extrabold text-white">{t.auth_title}</h2>
          <p className="mt-1.5 text-sm text-primary-100">{t.auth_sub}</p>
        </div>

        <div className="px-8 py-6">
          <button
            onClick={signInWithGoogle}
            disabled={busy}
            className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-charcoal/10 bg-white px-5 py-3.5 font-semibold text-charcoal transition-all hover:-translate-y-0.5 hover:border-charcoal/20 hover:shadow-card disabled:opacity-50"
          >
            <GoogleIcon />
            {t.continue_google}
          </button>

          <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-wide text-ink/40">
            <span className="h-px flex-1 bg-charcoal/10" />
            or
            <span className="h-px flex-1 bg-charcoal/10" />
          </div>

          <form onSubmit={submitEmail} className="space-y-3">
            {mode === 'signup' && (
              <label className="flex items-center gap-3 rounded-2xl bg-cream px-4 ring-1 ring-charcoal/10 focus-within:ring-2 focus-within:ring-primary-400">
                <UserIcon className="h-4 w-4 text-ink/40" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ism / Имя / Name"
                  required
                  className="w-full bg-transparent py-3.5 text-sm outline-none"
                />
              </label>
            )}
            <label className="flex items-center gap-3 rounded-2xl bg-cream px-4 ring-1 ring-charcoal/10 focus-within:ring-2 focus-within:ring-primary-400">
              <Mail className="h-4 w-4 text-ink/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@gmail.com"
                required
                className="w-full bg-transparent py-3.5 text-sm outline-none"
              />
            </label>
            <label className="flex items-center gap-3 rounded-2xl bg-cream px-4 ring-1 ring-charcoal/10 focus-within:ring-2 focus-within:ring-primary-400">
              <Lock className="h-4 w-4 text-ink/40" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                minLength={6}
                required
                className="w-full bg-transparent py-3.5 text-sm outline-none"
              />
            </label>

            {error && <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-600">{error}</p>}
            {info && <p className="rounded-xl bg-forest-50 px-4 py-2.5 text-sm text-forest-600">{info}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-2xl bg-primary-500 py-3.5 font-semibold text-white transition-all hover:bg-primary-600 disabled:opacity-50"
            >
              {busy ? t.loading : mode === 'signup' ? 'Ro‘yxatdan o‘tish' : t.sign_in}
            </button>
          </form>

          <button
            onClick={() => setMode((m) => (m === 'signin' ? 'signup' : 'signin'))}
            className="mt-4 w-full text-center text-sm text-ink/60 transition-colors hover:text-primary-600"
          >
            {mode === 'signin' ? signUpCopy : t.sign_in}
          </button>
        </div>
      </div>
    </div>
  );
}

export function GoogleIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/>
    </svg>
  );
}
