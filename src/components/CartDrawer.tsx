import { CheckCircle2, Minus, Plus, ShieldCheck, ShoppingCart, Trash2, Truck, X } from 'lucide-react';
import { useState } from 'react';
import { fmt, type CartItem } from '@/data/products';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onChangeQty: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

export function CartDrawer({ open, items, onClose, onChangeQty, onRemove, onClear }: CartDrawerProps) {
  const [placed, setPlaced] = useState(false);
  const [promo, setPromo] = useState('');
  const [promoOk, setPromoOk] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const discount = promoOk ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal >= 250_000 || subtotal === 0 ? 0 : 40_000;
  const total = subtotal - discount + shipping;

  const placeOrder = () => {
    setPlaced(true);
    onClear();
    setTimeout(() => {
      setPlaced(false);
      setPromo('');
      setPromoOk(false);
      onClose();
    }, 3200);
  };

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Savat"
      >
        <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
          <h2 className="font-display flex items-center gap-2 text-xl font-bold text-charcoal">
            <ShoppingCart className="h-5 w-5 text-primary-500" />
            Your cart
            {items.length > 0 && (
              <span className="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-bold text-primary-700">
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-primary-100 hover:text-primary-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {placed ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="anim-bounce-in grid h-20 w-20 place-items-center rounded-full bg-forest-100 text-forest-600">
              <CheckCircle2 className="h-10 w-10" />
            </span>
            <h3 className="font-display text-2xl font-extrabold text-charcoal">Order received!</h3>
            <p className="text-ink/70">
              Thank you! Our team will call you shortly to confirm your order.
            </p>
            <p className="text-sm text-ink/50">This is a demo — no payment was processed.</p>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-primary-100 text-primary-500">
              <ShoppingCart className="h-9 w-9" />
            </span>
            <h3 className="font-display text-xl font-bold text-charcoal">Your cart is empty</h3>
            <p className="text-sm text-ink/60">Browse the catalog and pick something you love</p>
            <button
              onClick={onClose}
              className="mt-2 rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-600"
            >
              Go to catalog
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="anim-fade-up mb-4 flex gap-4 rounded-2xl bg-white p-3 shadow-card ring-1 ring-charcoal/5"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-charcoal">{item.product.name}</p>
                    <p className="mt-0.5 text-sm font-semibold text-primary-600">
                      {fmt(item.product.price)}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full bg-cream ring-1 ring-charcoal/10">
                        <button
                          onClick={() => onChangeQty(item.product.id, -1)}
                          className="grid h-8 w-8 place-items-center rounded-l-full text-ink hover:text-primary-600"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-bold">{item.quantity}</span>
                        <button
                          onClick={() => onChangeQty(item.product.id, 1)}
                          className="grid h-8 w-8 place-items-center rounded-r-full text-ink hover:text-primary-600"
                          aria-label="Increase"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemove(item.product.id)}
                        aria-label="Remove"
                        className="grid h-8 w-8 place-items-center rounded-full text-ink/40 transition-colors hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-charcoal/10 bg-white px-6 py-5">
              <div className="flex gap-2">
                <input
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder="Discount code (BLOOM10)"
                  className="w-full rounded-full bg-cream px-4 py-2.5 text-sm outline-none ring-1 ring-charcoal/10 transition-shadow focus:ring-2 focus:ring-primary-400"
                />
                <button
                  onClick={() => setPromoOk(promo.trim().toUpperCase() === 'BLOOM10')}
                  className="shrink-0 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-primary-600"
                >
                  Qo'llash
                </button>
              </div>
              {promoOk && (
                <p className="anim-fade-up mt-2 text-xs font-semibold text-forest-600">
                  BLOOM10 applied — 10% off!
                </p>
              )}

              <dl className="mt-4 space-y-1.5 text-sm">
                <div className="flex justify-between text-ink/70">
                  <dt>Items</dt>
                  <dd>{fmt(subtotal)}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between font-semibold text-forest-600">
                    <dt>Discount</dt>
                    <dd>-{fmt(discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-ink/70">
                  <dt className="flex items-center gap-1.5">
                    <Truck className="h-4 w-4" />
                    Delivery
                  </dt>
                  <dd>{shipping === 0 ? 'Free' : fmt(shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-charcoal/10 pt-2 font-display text-lg font-extrabold text-charcoal">
                  <dt>Total</dt>
                  <dd>{fmt(total)}</dd>
                </div>
              </dl>

              <button
                onClick={placeOrder}
                className="mt-4 w-full rounded-full bg-primary-500 py-4 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-600 active:translate-y-0"
              >
                Place order
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink/50">
                <ShieldCheck className="h-3.5 w-3.5" />
                Secure checkout — your data is protected
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
