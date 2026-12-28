import { Flower2, Instagram, Send, Phone, MapPin, Mail } from 'lucide-react';

export function Footer({ onNavigate }: { onNavigate: (hash: string) => void }) {
  return (
    <footer className="bg-charcoal pt-16 text-cream/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white">
              <Flower2 className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-bold text-white">
              Bloom<span className="text-primary-500">Store</span>
            </span>
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            A boutique of curated home essentials and smart gadgets for your home and life. Since 2022.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Send, Phone].map((Icon, i) => (
              <button
                key={i}
                aria-label="Social link"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-all hover:-translate-y-1 hover:bg-primary-500 hover:text-white"
              >
                <Icon className="h-4.5 w-4.5" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: 'All products', hash: '#catalog' },
              { label: 'Home Goods', hash: '#catalog?cat=home' },
              { label: 'Gadgets', hash: '#catalog?cat=gadgets' },
              { label: 'Deals', hash: '#deal' },
            ].map((l) => (
              <li key={l.hash}>
                <button onClick={() => onNavigate(l.hash)} className="transition-colors hover:text-primary-400">
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">Help</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {['Shipping & delivery', 'Returns & exchanges', 'Warranty & service', 'Installments'].map((l) => (
              <li key={l}>
                <span className="cursor-pointer transition-colors hover:text-primary-400">{l}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              +998 90 123 45 67
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              salom@bloomstore.uz
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              Tashkent, Amir Temur Ave 108
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs sm:flex-row sm:px-6">
          <p>© 2026 Bloom Store. All rights reserved.</p>
          <p className="text-cream/40">Demo showcase — mockup for a Shopify storefront</p>
        </div>
      </div>
    </footer>
  );
}
