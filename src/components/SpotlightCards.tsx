import { Eye, Flame, Sparkles, TrendingUp } from 'lucide-react';
import { bestSeller, fmt, mostViewed, newest, type Product } from '@/data/products';
import { useReveal } from '@/lib/hooks';

interface SpotlightCardsProps {
  products: Product[];
  onAdd: (p: Product, el: HTMLElement | null) => void;
  onOpen: (p: Product) => void;
}

const config = [
  {
    pick: bestSeller,
    icon: Flame,
    label: 'Bestseller',
    sub: 'Most purchased this month',
    accent: 'from-primary-500 to-primary-700',
  },
  {
    pick: mostViewed,
    icon: Eye,
    label: 'Trending now',
    sub: 'Most viewed by shoppers',
    accent: 'from-charcoal to-ink',
  },
  {
    pick: newest,
    icon: Sparkles,
    label: 'Just landed',
    sub: 'Newest addition to the shelf',
    accent: 'from-forest-500 to-forest-700',
  },
] as const;

export function SpotlightCards({ products, onAdd, onOpen }: SpotlightCardsProps) {
  const ref = useReveal();

  if (products.length === 0) return null;

  return (
    <section ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="reveal flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-primary-600">Spotlight</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            What everyone's watching
          </h2>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {config.map((c, i) => {
          const product = c.pick(products);
          if (!product) return null;
          const discount = product.oldPrice
            ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
            : 0;
          const Icon = c.icon;

          return (
            <article
              key={c.label}
              className="reveal group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-charcoal/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover"
              style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
            >
              <button
                onClick={() => onOpen(product)}
                className="relative block aspect-[16/10] w-full overflow-hidden"
                aria-label={`${product.name} — view details`}
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span
                  className={`absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-gradient-to-r ${c.accent} px-3.5 py-1.5 text-xs font-bold text-white shadow-card`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {c.label}
                </span>
                {discount > 0 && (
                  <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-primary-600 backdrop-blur">
                    -{discount}%
                  </span>
                )}
              </button>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">{c.sub}</p>
                <button onClick={() => onOpen(product)} className="mt-1.5 text-left">
                  <h3 className="font-display line-clamp-1 text-lg font-bold text-charcoal transition-colors group-hover:text-primary-600">
                    {product.name}
                  </h3>
                </button>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink/60">{product.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-4 text-xs text-ink/60">
                  <span className="flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-primary-500" />
                    {product.sales.toLocaleString('en-US')} sold
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5 text-forest-500" />
                    {Math.round(product.views / 1000)}k views
                  </span>
                </div>

                <div className="mt-auto flex items-end justify-between pt-5">
                  <div>
                    {product.oldPrice && (
                      <p className="text-xs text-ink/40 line-through">{fmt(product.oldPrice)}</p>
                    )}
                    <p className="font-display text-xl font-extrabold text-charcoal">{fmt(product.price)}</p>
                  </div>
                  <button
                    onClick={() => onAdd(product, null)}
                    className="rounded-full bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-primary-600 active:scale-95"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
