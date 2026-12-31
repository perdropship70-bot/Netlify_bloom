import { HardHat, Menu, ShoppingCart, Search, X, Phone, ChevronDown, Package, RefreshCcw, ShieldCheck, CreditCard, Globe, LayoutDashboard, LogOut } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/LangContext';
import { languages } from '@/lib/i18n';
import { useAuth } from '@/lib/AuthContext';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (hash: string) => void;
  onOpenAuth: () => void;
  onOpenPanel: () => void;
  onSearch: (q: string) => void;
}

export function Logo({ light = false }: { light?: boolean }) {
  const { t } = useLang();
  return (
    <span className="flex items-center gap-2 select-none">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-card">
        <HardHat className="h-5 w-5" />
      </span>
      <span className={`font-display text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-charcoal'}`}>
        Qurilish<span className="text-primary-500">Do'koni</span>
      </span>
    </span>
  );
}

function LangSwitcher() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const current = languages.find((l) => l.code === lang);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-ink transition-colors hover:bg-primary-100 hover:text-primary-600"
        aria-label="Tilni almashtirish"
      >
        <Globe className="h-4 w-4" />
        {current?.short}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="anim-fade-up absolute right-0 top-12 z-50 w-40 overflow-hidden rounded-2xl bg-white py-1.5 shadow-card-hover ring-1 ring-charcoal/10">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-primary-50 ${
                l.code === lang ? 'font-bold text-primary-600' : 'text-ink'
              }`}
            >
              {l.label}
              <span className="text-xs text-ink/40">{l.short}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Header({ cartCount, onOpenCart, onNavigate, onOpenAuth, onOpenPanel, onSearch }: HeaderProps) {
  const { t } = useLang();
  const { user, isAdmin, isBoss, profile } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (hash: string) => {
    setMenuOpen(false);
    onNavigate(hash);
  };

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
    setMenuOpen(false);
  };

  const navLinks = [
    { label: t.nav_home, hash: '#home' },
    { label: t.nav_materials, hash: '#catalog?cat=materials' },
    { label: t.nav_tools, hash: '#catalog?cat=tools' },
    { label: t.nav_deals, hash: '#deal' },
    { label: t.nav_reviews, hash: '#testimonials' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-cream/90 shadow-card backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      {/* top strip */}
      <div className={`overflow-hidden bg-charcoal text-cream transition-all duration-300 ${scrolled ? 'max-h-0' : 'max-h-10'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6">
          <p className="flex items-center gap-2">
            <Phone className="h-3 w-3 text-primary-400" />
            <span>+998 90 123 45 67 — {t.hotline}</span>
          </p>
          <p className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-500" />
            {t.top_strip}
          </p>
        </div>
      </div>

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <button onClick={() => go('#home')} aria-label="Qurilish Do'koni bosh sahifa">
          <Logo />
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <button
              key={l.hash}
              onClick={() => go(l.hash)}
              className="group relative rounded-lg px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:text-primary-600"
            >
              {l.label}
              <span className="absolute inset-x-3.5 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-primary-500 transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          {/* search */}
          <form onSubmit={submitSearch} className="hidden md:block">
            <label className="flex h-10 items-center gap-2 rounded-full bg-white px-4 shadow-card ring-1 ring-charcoal/10 transition-shadow focus-within:ring-2 focus-within:ring-primary-400">
              <Search className="h-4 w-4 text-ink/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search}
                className="w-28 bg-transparent text-sm outline-none placeholder:text-ink/40 lg:w-36"
              />
            </label>
          </form>

          <LangSwitcher />

          <button
            onClick={onOpenCart}
            aria-label="Open cart"
            className="group relative flex h-10 items-center gap-2 rounded-full bg-charcoal px-4 text-sm font-semibold text-cream transition-all hover:bg-primary-600"
          >
            <ShoppingCart className="h-4.5 w-4.5" />
            <span className="hidden sm:inline">{t.cart}</span>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="anim-bounce-in absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary-500 px-1 text-[11px] font-bold text-white ring-2 ring-cream"
              >
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={onOpenPanel}
                className="flex h-10 items-center gap-2 rounded-full bg-white px-3.5 text-sm font-semibold text-charcoal shadow-card ring-1 ring-charcoal/10 transition-all hover:ring-primary-400"
              >
                <LayoutDashboard className="h-4 w-4 text-primary-500" />
                <span className="hidden lg:inline">{isAdmin ? (isBoss ? 'Boss' : 'Admin') : t.my_panel}</span>
                {(isAdmin || profile) && (
                  <span className="hidden h-2 w-2 rounded-full bg-forest-500 xl:block" />
                )}
              </button>
              <button
                onClick={() => supabaseSignOut()}
                aria-label={t.sign_out}
                title={t.sign_out}
                className="grid h-10 w-10 place-items-center rounded-full text-ink/60 transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <LogOut className="h-4.5 w-4.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="hidden h-10 items-center rounded-full bg-primary-500 px-5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-600 sm:flex"
            >
              {t.sign_in}
            </button>
          )}

          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t.menu}
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-primary-100 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* mobile nav */}
      <div
        className={`overflow-hidden bg-cream/95 shadow-card backdrop-blur-md transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-[32rem] border-t border-primary-100' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col p-3">
          <form onSubmit={submitSearch} className="mb-2">
            <label className="flex h-11 items-center gap-2 rounded-2xl bg-white px-4 shadow-card ring-1 ring-charcoal/10">
              <Search className="h-4 w-4 text-ink/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search}
                className="w-full bg-transparent text-sm outline-none"
              />
            </label>
          </form>
          {navLinks.map((l, i) => (
            <button
              key={l.hash}
              onClick={() => go(l.hash)}
              style={{ animationDelay: `${i * 50}ms` }}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-left font-medium text-ink transition-colors hover:bg-primary-50 hover:text-primary-600"
            >
              {l.label}
              <ChevronDown className="h-4 w-4 -rotate-90 text-primary-400" />
            </button>
          ))}
          {!user && (
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenAuth();
              }}
              className="mt-2 rounded-full bg-primary-500 py-3 font-semibold text-white"
            >
              {t.sign_in}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

async function supabaseSignOut() {
  const { supabase } = await import('@/lib/supabase');
  await supabase.auth.signOut();
  window.location.hash = '';
  window.location.reload();
}

const perks = [
  { icon: Package, titleKey: 'perks_free_title' as const, textKey: 'perks_free_text' as const },
  { icon: ShieldCheck, titleKey: 'perks_warranty_title' as const, textKey: 'perks_warranty_text' as const },
  { icon: RefreshCcw, titleKey: 'perks_return_title' as const, textKey: 'perks_return_text' as const },
  { icon: CreditCard, titleKey: 'perks_installment_title' as const, textKey: 'perks_installment_text' as const },
];

export function PerksStrip() {
  const { t } = useLang();
  return (
    <section className="border-y border-primary-100 bg-white/60">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {perks.map((p, i) => (
          <div key={p.titleKey} style={{ animationDelay: `${i * 90}ms` }} className="reveal flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary-100 text-primary-600">
              <p.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-charcoal">{t[p.titleKey]}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-ink/70">{t[p.textKey]}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
