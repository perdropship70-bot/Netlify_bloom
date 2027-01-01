import { ArrowRight, Sparkles, Star, Truck, Zap } from 'lucide-react';
import { useReveal } from '@/lib/hooks';
import { useLang } from '@/lib/LangContext';

function Headline({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="block">
      {text.split('').map((ch, i) => (
        <span key={i} className="anim-letter" style={{ animationDelay: `${delay + i * 40}ms` }}>
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

const heroImgs = [
  'https://images.pexels.com/photos/36003985/pexels-photo-36003985.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/13758319/pexels-photo-13758319.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/12278585/pexels-photo-12278585.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

const marqueeKeys = ['marquee_1', 'marquee_2', 'marquee_3', 'marquee_4', 'marquee_5', 'marquee_6'] as const;

export function Hero({ onShop }: { onShop: () => void }) {
  useReveal();
  const { t } = useLang();

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* backdrop */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-100 via-cream to-forest-50" />
        <div className="anim-spin-slow absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-gradient-to-br from-primary-300/40 to-primary-500/20 blur-3xl" />
        <div className="anim-spin-slow absolute -bottom-52 -left-40 h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-forest-200/50 to-primary-200/40 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:pb-28">
        {/* copy */}
        <div>
          <span className="reveal inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-primary-700 shadow-card ring-1 ring-primary-200">
            <Sparkles className="h-4 w-4" />
            {t.hero_tag}
          </span>

          <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
            <Headline text={t.hero_title_1} delay={150} />
            <span className="text-shimmer block">
              <Headline text={t.hero_title_2} delay={900} />
            </span>
          </h1>

          <p className="reveal mt-5 max-w-md text-lg leading-relaxed text-ink/80">{t.hero_sub}</p>

          <div className="reveal mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={onShop}
              className="anim-pulse-glow group flex items-center gap-2 rounded-full bg-primary-500 px-7 py-3.5 font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-primary-600"
            >
              {t.hero_cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => document.querySelector('#deal')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 rounded-full bg-white/80 px-7 py-3.5 font-semibold text-charcoal ring-1 ring-charcoal/10 transition-all hover:-translate-y-0.5 hover:ring-primary-400"
            >
              <Zap className="h-4 w-4 text-primary-500" />
              {t.hero_deals}
            </button>
          </div>

          <div className="reveal mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
            <span className="flex items-center gap-2">
              <span className="flex text-primary-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <b className="text-charcoal">4.9</b>
              <span className="text-ink/60">{t.hero_reviews}</span>
            </span>
            <span className="flex items-center gap-2 text-ink/70">
              <Truck className="h-4 w-4 text-forest-500" />
              {t.hero_delivery_note}
            </span>
          </div>
        </div>

        {/* floating collage */}
        <div className="relative mx-auto hidden h-[460px] w-full max-w-lg sm:block">
          <div className="anim-float absolute right-0 top-2 h-64 w-64 overflow-hidden rounded-[2rem] rounded-tr-[6rem] shadow-card-hover" style={{ '--float-rot': '2deg' } as React.CSSProperties}>
            <img src={heroImgs[0]} alt={t.brand} className="h-full w-full object-cover" loading="eager" />
          </div>
          <div className="anim-float-slow absolute left-0 top-24 h-52 w-52 overflow-hidden rounded-[2rem] rounded-bl-[5rem] shadow-card-hover" style={{ '--float-rot': '-3deg', animationDelay: '0.8s' } as React.CSSProperties}>
            <img src={heroImgs[1]} alt={t.brand} className="h-full w-full object-cover" />
          </div>
          <div className="anim-float absolute bottom-0 right-10 h-48 w-48 overflow-hidden rounded-[1.6rem] rounded-br-[4rem] shadow-card-hover" style={{ animationDelay: '1.6s' } as React.CSSProperties}>
            <img src={heroImgs[2]} alt={t.brand} className="h-full w-full object-cover" />
          </div>
          <div className="anim-float-slow absolute bottom-10 left-6 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-card backdrop-blur" style={{ animationDelay: '0.4s' }}>
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest-100 text-forest-600">
              <Truck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-charcoal">{t.hero_free_delivery}</p>
              <p className="text-xs text-ink/60">{t.hero_free_delivery_sub}</p>
            </div>
          </div>
          <div className="anim-float absolute right-24 top-1/2 flex items-center gap-2 rounded-2xl bg-charcoal/95 px-4 py-2.5 text-cream shadow-card" style={{ animationDelay: '2s' }}>
            <Star className="h-4 w-4 fill-primary-400 text-primary-400" />
            <span className="text-sm font-semibold">4.9 / 5</span>
          </div>
        </div>
      </div>

      {/* marquee strip */}
      <div className="relative overflow-hidden bg-charcoal py-3.5">
        <div className="anim-marquee flex w-max gap-10 whitespace-nowrap">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex gap-10">
              {marqueeKeys.map((k) => (
                <span key={k} className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-cream/90">
                  <Sparkles className="h-4 w-4 text-primary-400" />
                  {t[k]}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
