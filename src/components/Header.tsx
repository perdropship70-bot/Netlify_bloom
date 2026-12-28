import { Flower2, Menu, ShoppingCart, Search, X, Phone, ChevronDown, Package, RefreshCcw, ShieldCheck, CreditCard } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (hash: string) => void;
}

const navLinks = [
  { label: 'Home', hash: '#home' },
  { label: 'Home Goods', hash: '#catalog?cat=home' },
  { label: 'Gadgets', hash: '#catalog?cat=gadgets' },
  { label: 'Deals', hash: '#deal' },
  { label: 'Reviews', hash: '#testimonials' },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2 select-none">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-card">
        <Flower2 className="h-5 w-5" />
      </span>
      <span className={`font-display text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-charcoal'}`}>
        Bloom<span className="text-primary-500">Store</span>
      </span>
    </span>
  );
}

export function Header({ cartCount, onOpenCart, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/90 shadow-card backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      {/* top strip */}
      <div
        className={`overflow-hidden bg-charcoal text-cream transition-all duration-300 ${
          scrolled ? 'max-h-0' : 'max-h-10'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6">
          <p className="flex items-center gap-2">
            <Phone className="h-3 w-3 text-primary-400" />
            <span>+998 90 123 45 67 — open daily 9:00–20:00</span>
          </p>
          <p className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-500" />
            Free next-day delivery in Tashkent
          </p>
        </div>
      </div>

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <button onClick={() => go('#home')} aria-label="Bloom Store bosh sahifa">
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

        <div className="flex items-center gap-2">
          <button
            aria-label="Search"
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-primary-100 hover:text-primary-600"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            onClick={onOpenCart}
            aria-label="Open cart"
            className="group relative flex h-10 items-center gap-2 rounded-full bg-charcoal px-4 text-sm font-semibold text-cream transition-all hover:bg-primary-600"
          >
            <ShoppingCart className="h-4.5 w-4.5" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="anim-bounce-in absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary-500 px-1 text-[11px] font-bold text-white ring-2 ring-cream"
              >
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-primary-100 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* mobile nav */}
      <div
        className={`overflow-hidden bg-cream/95 shadow-card backdrop-blur-md transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-96 border-t border-primary-100' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col p-3">
          {navLinks.map((l, i) => (
            <button
              key={l.hash}
              onClick={() => go(l.hash)}
              style={{ animationDelay: `${i * 60}ms` }}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-left font-medium text-ink transition-colors hover:bg-primary-50 hover:text-primary-600"
            >
              {l.label}
              <ChevronDown className="h-4 w-4 -rotate-90 text-primary-400" />
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

const perks = [
  { icon: Package, title: 'Free delivery', text: 'Next day in Tashkent, 2-3 days to other regions' },
  { icon: ShieldCheck, title: '2-year warranty', text: 'All gadgets covered through official service centers' },
  { icon: RefreshCcw, title: '14-day returns', text: 'Changed your mind? Full refund, no questions asked' },
  { icon: CreditCard, title: 'Installments', text: 'Split into up to 12 months, interest-free' },
];

export function PerksStrip() {
  return (
    <section className="border-y border-primary-100 bg-white/60">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {perks.map((p, i) => (
          <div
            key={p.title}
            style={{ animationDelay: `${i * 90}ms` }}
            className="reveal flex items-start gap-3"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary-100 text-primary-600">
              <p.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-charcoal">{p.title}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-ink/70">{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
