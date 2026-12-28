import { ArrowRight, Quote, Star, Timer } from 'lucide-react';
import { useRef, useState } from 'react';
import { products, testimonials, fmt, type Product } from '@/data/products';
import { useCountdown, useReveal } from '@/lib/hooks';

export function DealBlock({
  onAdd,
  onOpen,
}: {
  onAdd: (p: Product, el: HTMLElement | null) => void;
  onOpen: (p: Product) => void;
}) {
  const ref = useReveal();
  const imgRef = useRef<HTMLDivElement>(null);
  const deal = products.find((p) => p.oldPrice) ?? products[0];
  const t = useCountdown(new Date(Date.now() + 1000 * 60 * 60 * 37).getTime());

  if (!deal) return null;

  const cells = [
    { v: t.days, l: 'days' },
    { v: t.hours, l: 'hrs' },
    { v: t.minutes, l: 'min' },
    { v: t.seconds, l: 'sec' },
  ];

  return (
    <section id="deal" ref={ref} className="scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="reveal mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-charcoal shadow-card-hover">
        <div className="grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-500/15 px-4 py-1.5 text-sm font-bold text-primary-400 ring-1 ring-primary-500/40">
              <Timer className="h-4 w-4" />
              Deal of the week
            </span>
            <h2 className="font-display mt-5 text-3xl font-extrabold leading-tight tracking-tight text-cream sm:text-4xl lg:text-5xl">
              {deal.name} — <span className="text-primary-400">25% off</span>
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-cream/70">{deal.description}</p>

            <div className="mt-8 flex gap-3">
              {cells.map((c) => (
                <div
                  key={c.l}
                  className="w-[74px] rounded-2xl bg-white/10 py-3 text-center backdrop-blur ring-1 ring-white/15"
                >
                  <p key={c.v} className="anim-bounce-in font-display text-2xl font-extrabold text-cream">
                    {String(c.v).padStart(2, '0')}
                  </p>
                  <p className="mt-0.5 text-xs uppercase tracking-wide text-cream/60">{c.l}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onAdd(deal, imgRef.current)}
                className="anim-pulse-glow flex items-center gap-2 rounded-full bg-primary-500 px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-600"
              >
                Grab the deal
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="font-display text-xl font-extrabold text-cream">
                {fmt(deal.price)}
                {deal.oldPrice && (
                  <span className="ml-2 text-base font-medium text-cream/40 line-through">
                    {fmt(deal.oldPrice)}
                  </span>
                )}
              </p>
            </div>
          </div>

          <div ref={imgRef} className="anim-float relative">
            <img
              src={deal.images[0]}
              alt={deal.name}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
            />
            <span className="absolute -top-4 -right-4 grid h-20 w-20 rotate-12 place-items-center rounded-full bg-primary-500 font-display text-lg font-extrabold text-white shadow-card-hover">
              -25%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const ref = useReveal();

  return (
    <section id="testimonials" ref={ref} className="scroll-mt-24 bg-forest-900 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-primary-400">Testimonials</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-cream sm:text-4xl">
            Loved by people like you
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((tst, i) => (
            <figure
              key={tst.name}
              className="reveal flex flex-col rounded-3xl bg-forest-800/70 p-6 ring-1 ring-white/10 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:bg-forest-800"
              style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
            >
              <Quote className="h-7 w-7 text-primary-400" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-cream/85">
                {tst.text}
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <p className="text-sm font-bold text-cream">{tst.name}</p>
                  <p className="text-xs text-cream/50">{tst.city}</p>
                </div>
                <span className="flex text-primary-400">
                  {[...Array(tst.rating)].map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const ref = useReveal();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <section ref={ref} className="px-4 py-20 sm:px-6">
      <div className="reveal mx-auto max-w-7xl rounded-[2.5rem] bg-gradient-to-br from-primary-500 to-primary-700 px-8 py-14 text-center shadow-card-hover sm:px-12">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Be the first to know
        </h2>
        <p className="mx-auto mt-3 max-w-md text-primary-100">
          New arrivals, private sales and subscriber-only discounts — one email a week.
        </p>
        {sent ? (
          <p className="anim-bounce-in mx-auto mt-8 w-fit rounded-full bg-white/15 px-6 py-3 font-semibold text-white backdrop-blur">
            Thanks for subscribing — your first discount code is on its way!
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes('@')) setSent(true);
            }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full bg-white/95 px-5 py-3.5 text-charcoal outline-none ring-2 ring-transparent transition-shadow placeholder:text-ink/40 focus:ring-white"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-charcoal px-7 py-3.5 font-semibold text-cream transition-all hover:-translate-y-0.5 hover:bg-ink"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
