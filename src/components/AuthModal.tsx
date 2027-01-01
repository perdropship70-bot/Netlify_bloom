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
              {busy ? t.loading : mode === 'signup' ? t.sign_up : t.sign_in}
            </button>
          </form>

          <button
            onClick={() => setMode((m) => (m === 'signin' ? 'signup' : 'signin'))}
            className="mt-4 w-full text-center text-sm text-ink/60 transition-colors hover:text-primary-600"
          >
            {mode === 'signin' ? t.sign_up : t.sign_in}
          </button>
        </div>
      </div>
    </div>
  );
}
