import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Star, Truck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { fmt, products as allProducts, type Product } from '@/data/products';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAdd: (p: Product, el: HTMLElement | null) => void;
}

export function ProductDetail({ product, onBack, onAdd }: ProductDetailProps) {
  const [imgIdx, setImgIdx] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setImgIdx(0);
    setColorIdx(0);
    setQty(1);
    window.scrollTo({ top: 0 });
  }, [product.id]);

  const related = allProducts.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
      <button
        onClick={onBack}
        className="group flex items-center gap-2 text-sm font-semibold text-ink/70 transition-colors hover:text-primary-600"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-card transition-transform group-hover:-translate-x-1">
          <ArrowLeft className="h-4 w-4" />
        </span>
        Back to catalog
      </button>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        {/* gallery */}
        <div ref={galleryRef} className="anim-fade-up">
          <div className="relative overflow-hidden rounded-3xl shadow-card">
            <img
              key={imgIdx}
              src={product.images[imgIdx]}
              alt={product.name}
              className="anim-fade-up aspect-[4/3] w-full object-cover"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-charcoal/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-cream">
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="absolute right-4 top-4 rounded-full bg-primary-500 px-4 py-1.5 text-xs font-bold text-white">
                -{discount}% off
              </span>
            )}
          </div>
          <div className="mt-4 flex gap-3">
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setImgIdx(i)}
                className={`overflow-hidden rounded-2xl ring-2 transition-all ${
                  i === imgIdx ? 'ring-primary-500' : 'ring-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" className="h-20 w-24 object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* info */}
        <div className="anim-fade-up" style={{ animationDelay: '120ms' }}>
          <div className="flex items-center gap-2 text-sm">
            <span className="flex text-primary-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? 'fill-current' : 'text-charcoal/20'}`} />
              ))}
            </span>
            <b className="text-charcoal">{product.rating}</b>
            <span className="text-ink/60">· {product.reviews} reviews</span>
          </div>

          <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-lg text-primary-700">{product.tagline}</p>

          <div className="mt-6 flex items-end gap-3">
            <p className="font-display text-4xl font-extrabold text-charcoal">{fmt(product.price)}</p>
            {product.oldPrice && (
              <p className="pb-1 text-lg text-ink/40 line-through">{fmt(product.oldPrice)}</p>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-ink/80">{product.description}</p>

          {/* colors */}
          <div className="mt-7">
            <p className="text-sm font-semibold text-charcoal">
              Color: <span className="text-ink/60">{['Graphite', 'Cream', 'Orange', 'Green', 'White', 'Terracotta'][colorIdx % 6]}</span>
            </p>
            <div className="mt-3 flex gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c}
                  onClick={() => setColorIdx(i)}
                  aria-label={`Color option ${i + 1}`}
                  className={`grid h-10 w-10 place-items-center rounded-full ring-2 ring-offset-2 ring-offset-cream transition-all ${
                    i === colorIdx ? 'ring-primary-500' : 'ring-charcoal/15 hover:ring-charcoal/40'
                  }`}
                  style={{ backgroundColor: c }}
                >
                  {i === colorIdx && (
                    <Check className={`h-4 w-4 ${['#1F1B16', '#27603D'].includes(c) ? 'text-white' : 'text-charcoal'}`} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* qty + add */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full bg-white shadow-card ring-1 ring-charcoal/10">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-12 w-12 place-items-center rounded-l-full text-ink transition-colors hover:bg-primary-50"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span key={qty} className="anim-bounce-in w-10 text-center font-display text-lg font-bold">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                className="grid h-12 w-12 place-items-center rounded-r-full text-ink transition-colors hover:bg-primary-50"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={() => onAdd(product, galleryRef.current)}
              className="anim-pulse-glow flex flex-1 items-center justify-center gap-2 rounded-full bg-primary-500 px-8 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-600 sm:flex-none"
            >
              <ShoppingBag className="h-5 w-5" />
              Add to cart
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/70">
            <span className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-forest-500" />
              {product.stock} in stock
            </span>
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-forest-500" />
              2-year official warranty
            </span>
          </div>
        </div>
      </div>

      {/* related */}
      <div className="mt-20">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-charcoal">
          You may also like
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => (
            <RelatedCard key={p.id} product={p} onOpen={onAdd} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RelatedCard({
  product,
  onOpen,
  delay,
}: {
  product: Product;
  onOpen: (p: Product, el: HTMLElement | null) => void;
  delay: number;
}) {
  const ref = useRef<HTMLImageElement>(null);
  return (
    <button
      onClick={() => onOpen(product, ref.current)}
      className="anim-fade-up group flex items-center gap-4 rounded-3xl bg-white p-4 text-left shadow-card ring-1 ring-charcoal/5 transition-all hover:-translate-y-1 hover:shadow-card-hover"
      style={{ animationDelay: `${delay}ms` }}
    >
      <img ref={ref} src={product.images[0]} alt={product.name} className="h-20 w-20 shrink-0 rounded-2xl object-cover" />
      <div className="min-w-0">
        <p className="font-display truncate text-sm font-bold text-charcoal group-hover:text-primary-600">
          {product.name}
        </p>
        <p className="mt-0.5 text-xs text-ink/60">{product.tagline}</p>
        <p className="font-display mt-1.5 font-extrabold text-charcoal">{fmt(product.price)}</p>
      </div>
    </button>
  );
}


