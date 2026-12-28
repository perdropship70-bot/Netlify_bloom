import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useRef, useState } from 'react';
import { fmt, type Product } from '@/data/products';
import { flyToCart } from '@/lib/hooks';

interface ProductCardProps {
  product: Product;
  onAdd: (p: Product, el: HTMLElement | null) => void;
  onOpen: (p: Product) => void;
  index?: number;
}

export function ProductCard({ product, onAdd, onOpen, index = 0 }: ProductCardProps) {
  const imgRef = useRef<HTMLButtonElement>(null);
  const [liked, setLiked] = useState(false);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <article
      className="reveal group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-charcoal/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover"
      style={{ '--reveal-delay': `${(index % 4) * 70}ms` } as React.CSSProperties}
    >
      <button
        ref={imgRef}
        onClick={() => onOpen(product)}
        className="relative block aspect-[4/3] w-full overflow-hidden"
        aria-label={`${product.name} — view details`}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute left-3 top-3 flex gap-2">
          {product.badge && (
            <span className="rounded-full bg-charcoal/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-cream backdrop-blur">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-full bg-primary-500 px-3 py-1 text-[11px] font-bold text-white">
              -{discount}%
            </span>
          )}
        </div>
      </button>

      <button
        onClick={() => setLiked((v) => !v)}
        aria-label="Add to favorites"
        className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition-all duration-300 ${
          liked ? 'bg-primary-500 text-white' : 'bg-white/85 text-ink hover:bg-white'
        }`}
      >
        <Heart className={`h-4 w-4 transition-transform ${liked ? 'fill-current scale-110' : ''}`} />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs text-ink/60">
          <Star className="h-3.5 w-3.5 fill-primary-400 text-primary-400" />
          <b className="text-charcoal">{product.rating}</b>
          <span>({product.reviews} reviews)</span>
        </div>

        <button onClick={() => onOpen(product)} className="mt-1.5 text-left">
          <h3 className="font-display line-clamp-1 text-base font-bold text-charcoal transition-colors group-hover:text-primary-600">
            {product.name}
          </h3>
        </button>
        <p className="mt-0.5 line-clamp-1 text-sm text-ink/60">{product.tagline}</p>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            {product.oldPrice && (
              <p className="text-xs text-ink/40 line-through">{fmt(product.oldPrice)}</p>
            )}
            <p className="font-display text-lg font-extrabold text-charcoal">{fmt(product.price)}</p>
          </div>
          <button
            onClick={() => onAdd(product, imgRef.current)}
            aria-label={`Add ${product.name} to cart`}
            className="grid h-11 w-11 place-items-center rounded-2xl bg-primary-500 text-white shadow-card transition-all duration-300 hover:scale-110 hover:bg-primary-600 active:scale-95"
          >
            <ShoppingBag className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
