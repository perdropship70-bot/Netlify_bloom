import { useCallback, useEffect, useState } from 'react';
import { Header, PerksStrip } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Catalog, NewArrivals } from '@/components/Catalog';
import { ProductDetail } from '@/components/ProductDetail';
import { CartDrawer } from '@/components/CartDrawer';
import { DealBlock, Testimonials, Newsletter } from '@/components/Sections';
import { SpotlightCards } from '@/components/SpotlightCards';
import { Footer } from '@/components/Footer';
import { products, type CartItem, type Product } from '@/data/products';
import { flyToCart } from '@/lib/hooks';

type Route = { page: 'home' } | { page: 'product'; product: Product };

export default function App() {
  const [route, setRoute] = useState<Route>({ page: 'home' });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const cartBtnRef = useCallback(() => document.querySelector<HTMLElement>('[aria-label="Open cart"]'), []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleAdd = (p: Product, el: HTMLElement | null) => {
    flyToCart(el, cartBtnRef());
    setCart((prev) => {
      const found = prev.find((i) => i.product.id === p.id);
      if (found) {
        return prev.map((i) =>
          i.product.id === p.id ? { ...i, quantity: Math.min(p.stock, i.quantity + 1) } : i
        );
      }
      return [...prev, { product: p, quantity: 1 }];
    });
    showToast(`${p.name} added to cart`);
  };

  const changeQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === id
            ? { ...i, quantity: Math.min(i.product.stock, Math.max(0, i.quantity + delta)) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const navigate = (hash: string) => {
    if (hash === '#home') {
      setRoute({ page: 'home' });
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
      return;
    }
    if (hash.startsWith('#catalog?cat=')) {
      const cat = hash.split('=')[1] as 'home' | 'gadgets';
      setCatalogFilter(cat);
      if (route.page !== 'home') setRoute({ page: 'home' });
      requestAnimationFrame(() =>
        document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })
      );
      return;
    }
    if (hash === '#catalog') {
      setCatalogFilter('all');
      if (route.page !== 'home') setRoute({ page: 'home' });
      requestAnimationFrame(() =>
        document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })
      );
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const [catalogFilter, setCatalogFilter] = useState<'all' | 'home' | 'gadgets'>('all');

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen]);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} onNavigate={navigate} />

      {route.page === 'product' ? (
        <ProductDetail
          product={route.product}
          onBack={() => {
            setRoute({ page: 'home' });
            requestAnimationFrame(() =>
              document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })
            );
          }}
          onAdd={handleAdd}
        />
      ) : (
        <main>
          <Hero onShop={() => navigate('#catalog')} />
          <PerksStrip />
          <SpotlightCards products={products} onAdd={handleAdd} onOpen={(p) => setRoute({ page: 'product', product: p })} />
          <NewArrivals onAdd={handleAdd} onOpen={(p) => setRoute({ page: 'product', product: p })} />
          <Catalog filter={catalogFilter} onFilterChange={setCatalogFilter} onAdd={handleAdd} onOpen={(p) => setRoute({ page: 'product', product: p })} />
          <DealBlock onAdd={handleAdd} onOpen={(p) => setRoute({ page: 'product', product: p })} />
          <Testimonials />
          <Newsletter />
        </main>
      )}

      <Footer onNavigate={navigate} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeQty}
        onRemove={(id) => setCart((prev) => prev.filter((i) => i.product.id !== id))}
        onClear={() => setCart([])}
      />

      {/* toast */}
      <div
        className={`fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 transition-all duration-300 ${
          toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <p className="flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-cream shadow-card-hover">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-primary-500 text-[11px] font-bold text-white">
            ✓
          </span>
          {toast}
        </p>
      </div>
    </div>
  );
}
