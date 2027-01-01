import { Instagram, Send, Phone, MapPin, Mail } from 'lucide-react';
import { Logo } from '@/components/Header';
import { useLang } from '@/lib/LangContext';

export function Footer({ onNavigate }: { onNavigate: (hash: string) => void }) {
  const { t } = useLang();
  return (
    <footer className="bg-charcoal pt-16 text-cream/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{t.footer_about}</p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Send, Phone].map((Icon, i) => (
              <button
                key={i}
                aria-label={t.social}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-all hover:-translate-y-1 hover:bg-primary-500 hover:text-white"
              >
                <Icon className="h-4.5 w-4.5" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">{t.footer_shop}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: t.footer_all_products, hash: '#catalog' },
              { label: t.nav_materials, hash: '#catalog?cat=materials' },
              { label: t.nav_tools, hash: '#catalog?cat=tools' },
              { label: t.nav_deals, hash: '#deal' },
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
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">{t.footer_help}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[t.footer_shipping, t.footer_returns, t.footer_warranty, t.footer_installments].map((l) => (
              <li key={l}>
                <span className="cursor-pointer transition-colors hover:text-primary-400">{l}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">{t.footer_contact}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              +998 90 123 45 67
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              salom@qurilishdokoni.uz
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              Toshkent, Amir Temur ko‘chasi 108
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs sm:flex-row sm:px-6">
          <p>© 2027 {t.brand}. {t.footer_rights}</p>
          <p className="text-cream/40">{t.footer_demo}</p>
        </div>
      </div>
    </footer>
  );
}
