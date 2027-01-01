import { LayoutGrid, Hammer, PaintRoller, Truck, PackageOpen } from 'lucide-react';
import { useMemo, useRef } from 'react';
import type { Product } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { useReveal } from '@/lib/hooks';
import { useLang } from '@/lib/LangContext';

type Filter = string;

const tabs: { key: string; labelKey: 'cat_all' | 'cat_materials' | 'cat_tools' | 'cat_finishing' | 'cat_equipment'; icon: typeof LayoutGrid }[] = [
  { key: 'all', labelKey: 'cat_all', icon: LayoutGrid },
  { key: 'materials', labelKey: 'cat_materials', icon: Hammer },
  { key: 'tools', labelKey: 'cat_tools', icon: Truck },
  { key: 'finishing', labelKey: 'cat_finishing', icon: PaintRoller },
  { key: 'equipment', labelKey: 'cat_equipment', icon: PackageOpen },
];

export function Catalog({
  products,
  filter,
  onFilterChange,
  onAdd,
  onOpen,
}: {
  products: Product[];
  filter: Filter;
  onFilterChange: (f: Filter) => void;
  onAdd: (p: Product, el: HTMLElement | null) => void;
  onOpen: (p: Product) => void;
}) {
  const { t } = useLang();
  const railRef = useRef<HTMLDivElement>(null);
  const sectionRef = useReveal();

  const filtered = useMemo(
    () => (filter === 'all' ? products : products.filter((p) => p.category === filter)),
    [filter, products]
  );

  return (
    <section id="catalog" ref={sectionRef} className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="reveal flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-primary-600">{t.cart}</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            {t.catalog_title}
          </h2>
          <p className="mt-2 max-w-md text-ink/70">{t.catalog_sub}</p>
        </div>

        <div className="flex flex-wrap rounded-full bg-white p-1.5 shadow-card ring-1 ring-charcoal/5">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => onFilterChange(tab.key)}
              className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                filter === tab.key
                  ? 'bg-primary-500 text-white shadow-card'
                  : 'text-ink hover:text-primary-600'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {t[tab.labelKey]}
            </button>
          ))}
        </div>
      </div>

      <div
        key={filter}
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {filtered.map((p, i) => (
          <div key={p.id} className="anim-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
            <ProductCard product={p} onAdd={onAdd} onOpen={onOpen} index={i} />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="anim-fade-up mt-10 flex flex-col items-center gap-4 rounded-3xl border-2 border-dashed border-primary-200 bg-white/60 px-6 py-16 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-primary-100 text-primary-500">
            <PackageOpen className="h-8 w-8" />
          </span>
          <h3 className="font-display text-xl font-bold text-charcoal">{t.empty_catalog_title}</h3>
          <p className="max-w-sm text-sm leading-relaxed text-ink/60">{t.empty_catalog_text}</p>
        </div>
      )}

      {filtered.length > 0 && (
        <p ref={railRef} className="mt-8 text-center text-sm text-ink/50">
          {filtered.length} {t.shown_count}
        </p>
      )}
    </section>
  );
}

export function NewArrivals({
  products,
  onAdd,
  onOpen,
}: {
  products: Product[];
  onAdd: (p: Product, el: HTMLElement | null) => void;
  onOpen: (p: Product) => void;
}) {
  const { t } = useLang();
  const ref = useReveal();
  const newest = [...products].sort((a, b) => b.addedAt - a.addedAt).slice(0, 6);

  if (newest.length === 0) return null;

  return (
    <section id="new" ref={ref} className="bg-gradient-to-b from-transparent via-primary-50/60 to-transparent py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary-600">{t.spotlight_new}</p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
              {t.arrivals_title}
            </h2>
          </div>
          <button
            onClick={() => document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })}
            className="hidden shrink-0 items-center gap-1.5 rounded-full border border-primary-300 px-5 py-2.5 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-500 hover:text-white sm:flex"
          >
            {t.arrivals_all}
          </button>
        </div>

        <div className="rail reveal mt-8 flex snap-x gap-5 overflow-x-auto pb-4">
          {newest.map((p, i) => (
            <div key={p.id} className="w-72 shrink-0 snap-start">
              <ProductCard product={p} onAdd={onAdd} onOpen={onOpen} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
