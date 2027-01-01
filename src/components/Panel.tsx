import { useCallback, useEffect, useState } from 'react';
import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Star,
  Eye,
  Crown,
  UserCog,
  Loader2,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth, type Profile } from '@/lib/AuthContext';
import { useLang } from '@/lib/LangContext';
import { fmtSum, type Dict } from '@/lib/i18n';
import { fetchProducts, type DbProduct } from '@/lib/products';
import type { Product } from '@/data/products';
import { Logo } from '@/components/Header';

type Tab = 'dashboard' | 'orders' | 'products' | 'customers' | 'stats' | 'profile';

interface OrderRow {
  id: string;
  user_id: string;
  items: CartItem[];
  total: number;
  status: 'new' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  customer_name: string | null;
  customer_phone: string | null;
  address: string | null;
  created_at: string;
}

interface PanelProps {
  onBack: () => void;
  onEditProduct?: (p: Product) => void;
}

const statusKey = (s: OrderRow['status']) => `status_${s}` as keyof Dict;

export function Panel({ onBack, onEditProduct }: PanelProps) {
  const { profile, isAdmin, isBoss, refreshProfile } = useAuth();
  const { t, lang } = useLang();
  const [tab, setTab] = useState<Tab>('dashboard');

  const tabs: { id: Tab; label: string; icon: typeof Package; bossOnly?: boolean; adminOnly?: boolean }[] = [
    { id: 'dashboard', label: t.dashboard, icon: Package },
    { id: 'orders', label: t.orders, icon: ShoppingCart },
    { id: 'products', label: t.products, icon: Package, adminOnly: true },
    { id: 'customers', label: t.customers, icon: Users, adminOnly: true },
    { id: 'stats', label: t.stats, icon: TrendingUp, bossOnly: true },
    { id: 'profile', label: t.profile, icon: UserCog },
  ];

  if (!profile) return null;

  const visible = tabs.filter((x) => {
    if (x.bossOnly) return isBoss;
    if (x.adminOnly) return isAdmin;
    return true;
  });

  const signOut = async () => {
    await supabase.auth.signOut();
    window.location.hash = '';
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-40 border-b border-primary-100 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <button onClick={onBack}>
            <Logo />
          </button>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-bold text-charcoal">{profile.full_name || profile.email}</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">
                {isBoss ? 'Boss' : isAdmin ? 'Admin' : 'Client'}
              </p>
            </div>
            <button
              onClick={signOut}
              aria-label={t.sign_out}
              className="grid h-10 w-10 place-items-center rounded-full text-ink/60 transition-colors hover:bg-red-50 hover:text-red-500"
            >
              <LogOut className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap gap-2">
          {visible.map((x) => (
            <button
              key={x.id}
              onClick={() => setTab(x.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
                tab === x.id
                  ? 'bg-charcoal text-cream shadow-card'
                  : 'bg-white text-ink ring-1 ring-charcoal/10 hover:ring-primary-400'
              }`}
            >
              <x.icon className="h-4 w-4" />
              {x.label}
            </button>
          ))}
        </div>

        {tab === 'dashboard' && <Dashboard profile={profile} isBoss={isBoss} isAdmin={isAdmin} lang={lang} />}
        {tab === 'orders' && <OrdersTab isAdmin={isAdmin} />}
        {tab === 'products' && isAdmin && <ProductsTab onEditProduct={onEditProduct} />}
        {tab === 'customers' && isAdmin && <CustomersTab />}
        {tab === 'stats' && isBoss && <StatsTab />}
        {tab === 'profile' && <ProfileTab onSaved={refreshProfile} />}
      </div>
    </div>
  );
}

/* ---------------- Client dashboard ---------------- */

function Dashboard({ profile, isBoss, isAdmin, lang }: { profile: Profile; isBoss: boolean; isAdmin: boolean; lang: string }) {
  const [orders, setOrders] = useState<OrderRow[] | null>(null);

  useEffect(() => {
    supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => setOrders((data as OrderRow[]) ?? []));
  }, []);

  const spent = (orders ?? []).filter((o) => o.status !== 'cancelled').reduce((s, o) => s + Number(o.total), 0);
  const active = (orders ?? []).filter((o) => ['new', 'processing', 'shipped'].includes(o.status)).length;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-primary-500 to-primary-700 p-8 text-white">
        <p className="text-sm opacity-80">{t.my_panel}</p>
        <h2 className="font-display text-2xl font-extrabold">{profile.full_name || profile.email}</h2>
        <p className="mt-1 text-sm opacity-90">{profile.email}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={ShoppingCart} label={t.orders} value={String(orders?.length ?? 0)} />
        <StatCard icon={Package} label={t.status_processing} value={String(active)} />
        <StatCard icon={TrendingUp} label={t.total_label} value={fmtSum(spent)} />
      </div>
      <RecentOrders orders={(orders ?? []).slice(0, 4)} lang={lang} />
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: typeof Package; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-card ring-1 ring-charcoal/5">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-100 text-primary-600">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</p>
        <p className="font-display text-lg font-bold text-charcoal">{value}</p>
      </div>
    </div>
  );
}

function statusBadgeClass(status: OrderRow['status']) {
  switch (status) {
    case 'new':
      return 'bg-primary-100 text-primary-700';
    case 'processing':
      return 'bg-amber-100 text-amber-700';
    case 'shipped':
      return 'bg-sky-100 text-sky-700';
    case 'delivered':
      return 'bg-forest-100 text-forest-700';
    case 'cancelled':
      return 'bg-red-100 text-red-600';
  }
}

function RecentOrders({ orders, lang }: { orders: OrderRow[]; lang: string }) {
  const { t } = useLang();
  if (!orders.length) return <EmptyState text={t.cart_empty_text} />;
  return (
    <div className="space-y-3">
      {orders.map((o) => (
        <div key={o.id} className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-card ring-1 ring-charcoal/5">
          <div>
            <p className="text-sm font-bold text-charcoal">#{o.id.slice(0, 8)}</p>
            <p className="text-xs text-ink/50">{new Date(o.created_at).toLocaleDateString()}</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusBadgeClass(o.status)}`}>
            {t[statusKey(o.status)]}
          </span>
          <p className="text-sm font-bold text-charcoal">{fmtSum(Number(o.total))}</p>
        </div>
      ))}
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-charcoal/10 p-10 text-center text-sm text-ink/50">
      {text}
    </div>
  );
}

/* ---------------- Orders (client: own; admin: all) ---------------- */

function OrdersTab({ isAdmin }: { isAdmin: boolean }) {
  const { t } = useAuthLang();
  const [orders, setOrders] = useState<OrderRow[] | null>(null);

  useEffect(() => {
    let alive = true;
    supabase.auth.getUser().then(({ data }) => {
      let req = supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (!isAdmin && data.user) req = req.eq('user_id', data.user.id);
      req.then(({ data: rows }) => {
        if (alive) setOrders((rows as OrderRow[]) ?? []);
      });
    });
    return () => {
      alive = false;
    };
  }, [isAdmin]);

  const setStatus = async (id: string, status: OrderRow['status']) => {
    await supabase.from('orders').update({ status }).eq('id', id);
    setOrders((prev) => (prev ?? []).map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const flow: OrderRow['status'][] = ['new', 'processing', 'shipped', 'delivered'];

  if (!orders) {
    return (
      <div className="grid place-items-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  if (!orders.length) return <EmptyState text={t.cart_empty_text} />;

  return (
    <div className="space-y-3">
      {orders.map((o) => (
        <div key={o.id} className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-charcoal/5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-charcoal">#{o.id.slice(0, 8)}</p>
              <p className="text-xs text-ink/50">
                {new Date(o.created_at).toLocaleDateString()} · {o.customer_name ?? '—'} · {o.customer_phone ?? '—'}
              </p>
            </div>
            <p className="font-display text-lg font-bold text-charcoal">{fmtSum(Number(o.total))}</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {(o.items ?? []).map((i, idx) => (
              <span key={idx} className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-ink">
                {i.product?.name} × {i.quantity}
              </span>
            ))}
          </div>
          {o.address && <p className="mt-2 text-xs text-ink/50">{o.address}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusBadgeClass(o.status)}`}>
              {t[statusKey(o.status)]}
            </span>
            {isAdmin && o.status !== 'cancelled' && o.status !== 'delivered' && (
              <div className="flex flex-wrap gap-1.5">
                {flow
                  .filter((s) => s !== o.status)
                  .map((s) => (
                    <button
                      key={s}
                      onClick={() => setStatus(o.id, s)}
                      className="rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-ink ring-1 ring-charcoal/10 transition-colors hover:ring-primary-400 hover:text-primary-600"
                    >
                      → {t[statusKey(s)]}
                    </button>
                  ))}
                <button
                  onClick={() => setStatus(o.id, 'cancelled')}
                  className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-500 transition-colors hover:bg-red-100"
                >
                  {t.status_cancelled}
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function useAuthLang() {
  return useLang();
}

/* ---------------- Products (admin CRUD) ---------------- */

const emptyForm = {
  name_uz: '',
  name_ru: '',
  name_en: '',
  name_tr: '',
  description_uz: '',
  description_ru: '',
  description_en: '',
  description_tr: '',
  category: 'materials' as const,
  price: '',
  old_price: '',
  image: '',
  stock: '',
  badge: '',
};

function ProductsTab({ onEditProduct }: { onEditProduct?: (p: Product) => void }) {
  const { t, lang } = useLang();
  const [rows, setRows] = useState<DbProduct[] | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<typeof emptyForm>(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    setRows((data as DbProduct[]) ?? []);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const openEdit = (p: DbProduct) => {
    setEditId(p.id);
    setForm({
      name_uz: p.name_uz,
      name_ru: p.name_ru,
      name_en: p.name_en,
      name_tr: p.name_tr,
      description_uz: p.description_uz,
      description_ru: p.description_ru,
      description_en: p.description_en,
      description_tr: p.description_tr,
      category: p.category,
      price: String(p.price),
      old_price: p.old_price ? String(p.old_price) : '',
      image: p.image,
      stock: String(p.stock),
      badge: p.badge ?? '',
    });
    setShowForm(true);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const payload = {
      name_uz: form.name_uz,
      name_ru: form.name_ru || form.name_uz,
      name_en: form.name_en || form.name_uz,
      name_tr: form.name_tr || form.name_uz,
      description_uz: form.description_uz,
      description_ru: form.description_ru || form.description_uz,
      description_en: form.description_en || form.description_uz,
      description_tr: form.description_tr || form.description_uz,
      category: form.category,
      price: Number(form.price),
      old_price: form.old_price ? Number(form.old_price) : null,
      image: form.image,
      images: form.image ? [form.image] : [],
      stock: Number(form.stock || 0),
      badge: form.badge || null,
    };
    const req = editId
      ? supabase.from('products').update(payload).eq('id', editId)
      : supabase.from('products').insert(payload);
    const { error: err } = await req;
    if (err) setError(err.message);
    else {
      setShowForm(false);
      setEditId(null);
      setForm(emptyForm);
      await load();
    }
    setBusy(false);
  };

  const remove = async (id: string) => {
    const { error: err } = await supabase.from('products').delete().eq('id', id);
    if (!err) setRows((prev) => (prev ?? []).filter((p) => p.id !== id));
  };

  if (!products) {
    return (
      <div className="grid place-items-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button
        onClick={() => {
          setShowForm((v) => !v);
          setEditId(null);
          setForm(emptyForm);
        }}
        className="flex items-center gap-2 rounded-full bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-600"
      >
        <Plus className="h-4 w-4" />
        {t.products}
      </button>

      {showForm && (
        <form onSubmit={submit} className="space-y-3 rounded-3xl bg-white p-6 shadow-card ring-1 ring-charcoal/5">
          <div className="grid gap-3 sm:grid-cols-2">
            {(['name_uz', 'name_ru', 'name_en', 'name_tr'] as const).map((f) => (
              <input
                key={f}
                value={form[f]}
                onChange={(e) => setForm((p) => ({ ...p, [f]: e.target.value }))}
                placeholder={`Nomi (${f.slice(-2).toUpperCase()})`}
                required={f === 'name_uz'}
                className="rounded-2xl bg-cream px-4 py-3 text-sm ring-1 ring-charcoal/10 outline-none focus:ring-2 focus:ring-primary-400"
              />
            ))}
          </div>
          {(['description_uz', 'description_ru', 'description_en', 'description_tr'] as const).map((f) => (
            <textarea
              key={f}
              value={form[f]}
              onChange={(e) => setForm((p) => ({ ...p, [f]: e.target.value }))}
              placeholder={`Tavsif (${f.slice(-2).toUpperCase()})`}
              rows={2}
              className="w-full rounded-2xl bg-cream px-4 py-3 text-sm ring-1 ring-charcoal/10 outline-none focus:ring-2 focus:ring-primary-400"
            />
          ))}
          <div className="grid gap-3 sm:grid-cols-4">
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as typeof emptyForm.category }))}
              className="rounded-2xl bg-cream px-4 py-3 text-sm ring-1 ring-charcoal/10 outline-none focus:ring-2 focus:ring-primary-400"
            >
              <option value="materials">{t.cat_materials}</option>
              <option value="tools">{t.cat_tools}</option>
              <option value="finishing">{t.cat_finishing}</option>
              <option value="equipment">{t.cat_equipment}</option>
            </select>
            <input
              value={form.price}
              onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
              placeholder="Narx (so'm)"
              type="number"
              required
              className="rounded-2xl bg-cream px-4 py-3 text-sm ring-1 ring-charcoal/10 outline-none focus:ring-2 focus:ring-primary-400"
            />
            <input
              value={form.stock}
              onChange={(e) => setForm((p) => ({ ...p, stock: e.target.value }))}
              placeholder="Ombor"
              type="number"
              className="rounded-2xl bg-cream px-4 py-3 text-sm ring-1 ring-charcoal/10 outline-none focus:ring-2 focus:ring-primary-400"
            />
            <input
              value={form.badge}
              onChange={(e) => setForm((p) => ({ ...p, badge: e.target.value }))}
              placeholder="Badge"
              className="rounded-2xl bg-cream px-4 py-3 text-sm ring-1 ring-charcoal/10 outline-none focus:ring-2 focus:ring-primary-400"
            />
          </div>
          <input
            value={form.image}
            onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
            placeholder="Rasm URL"
            className="w-full rounded-2xl bg-cream px-4 py-3 text-sm ring-1 ring-charcoal/10 outline-none focus:ring-2 focus:ring-primary-400"
          />
          {error && <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-600">{error}</p>}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={busy}
              className="rounded-2xl bg-charcoal px-6 py-3 text-sm font-semibold text-cream transition-opacity disabled:opacity-50"
            >
              {editId ? 'Saqlash' : 'Qo‘shish'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-2xl bg-cream px-6 py-3 text-sm font-semibold text-ink ring-1 ring-charcoal/10"
            >
              {t.close}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-3">
        {rows.map((p) => (
          <div key={p.id} className="flex items-center gap-4 rounded-2xl bg-white p-3 shadow-card ring-1 ring-charcoal/5">
            <img src={p.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-charcoal">{p[`name_${lang}`] || p.name_uz}</p>
              <p className="text-xs text-ink/50">{fmtSum(Number(p.price))} · {t[p.category === 'materials' ? 'cat_materials' : p.category === 'tools' ? 'cat_tools' : p.category === 'finishing' ? 'cat_finishing' : 'cat_equipment']}</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-ink/50">
              <Star className="h-3.5 w-3.5 text-amber-400" /> {p.sales}
              <Eye className="ml-2 h-3.5 w-3.5" /> {p.views}
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={() => openEdit(p)}
                className="grid h-9 w-9 place-items-center rounded-xl bg-cream text-ink/60 ring-1 ring-charcoal/10 transition-colors hover:text-primary-600"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => remove(p.id)}
                className="grid h-9 w-9 place-items-center rounded-xl bg-red-50 text-red-500 transition-colors hover:bg-red-100"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Customers (admin) ---------------- */

function CustomersTab() {
  const { t } = useLang();
  const [rows, setRows] = useState<(Profile & { order_count?: number })[] | null>(null);

  useEffect(() => {
    supabase.from('profiles').select('*').order('email').then(({ data }) => setRows((data as Profile[]) ?? []));
  }, []);

  if (!rows) {
    return (
      <div className="grid place-items-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }
  if (!rows.length) return <EmptyState text="—" />;

  return (
    <div className="grid gap-3">
      {rows.map((c) => (
        <div key={c.id} className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-card ring-1 ring-charcoal/5">
          <div>
            <p className="text-sm font-bold text-charcoal">{c.full_name || c.email}</p>
            <p className="text-xs text-ink/50">{c.email}{c.phone ? ` · ${c.phone}` : ''}</p>
          </div>
          <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
            {c.role}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Stats (boss) ---------------- */

function StatsTab() {
  const { lang } = useLang();
  const [orders, setOrders] = useState<OrderRow[] | null>(null);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [profiles, setProfiles] = useState<Profile[] | null>(null);

  useEffect(() => {
    supabase.from('orders').select('*').then(({ data }) => setOrders((data as OrderRow[]) ?? []));
    fetchProducts(lang).then(setProducts).catch(() => setProducts([]));
    supabase.from('profiles').select('*').then(({ data }) => setProfiles((data as Profile[]) ?? []));
  }, [lang]);

  if (!orders || !products || !profiles) {
    return (
      <div className="grid place-items-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  const paid = orders.filter((o) => o.status !== 'cancelled');
  const revenue = paid.reduce((s, o) => s + Number(o.total), 0);
  const avg = paid.length ? Math.round(revenue / paid.length) : 0;

  const soldMap = new Map<string, number>();
  for (const o of paid) for (const i of o.items ?? []) {
    soldMap.set(i.product?.id, (soldMap.get(i.product?.id) ?? 0) + i.quantity);
  }
  const top = [...products]
    .sort((a, b) => (soldMap.get(b.id) ?? 0) - (soldMap.get(a.id) ?? 0) || b.sales - a.sales)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={TrendingUp} label={t.total_label} value={fmtSum(revenue)} />
        <StatCard icon={ShoppingCart} label={t.orders} value={String(orders.length)} />
        <StatCard icon={Users} label={t.customers} value={String(profiles.length)} />
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-charcoal/5">
        <div className="mb-4 flex items-center gap-2">
          <Crown className="h-5 w-5 text-primary-500" />
          <h3 className="font-display text-lg font-bold text-charcoal">Top 5</h3>
        </div>
        <div className="space-y-2">
          {top.map((p, i) => (
            <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-cream p-3">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary-500 text-sm font-bold text-white">
                {i + 1}
              </span>
              <img src={p.images[0]} alt="" className="h-10 w-10 rounded-lg object-cover" />
              <p className="min-w-0 flex-1 truncate text-sm font-semibold text-charcoal">{p.name}</p>
              <p className="text-sm font-bold text-charcoal">{soldMap.get(p.id) ?? p.sales}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-charcoal/5">
        <div className="mb-4 flex items-center gap-2">
          <UserCog className="h-5 w-5 text-primary-500" />
          <h3 className="font-display text-lg font-bold text-charcoal">{t.customers}</h3>
        </div>
        <div className="grid gap-2">
          {profiles.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-2xl bg-cream p-3">
              <p className="truncate text-sm font-semibold text-charcoal">{c.full_name || c.email}</p>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink ring-1 ring-charcoal/10">
                {c.role}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-center text-xs text-ink/50">Ø {fmtSum(avg)}</p>
    </div>
  );
}

/* ---------------- Profile (client) ---------------- */

function ProfileTab({ onSaved }: { onSaved: () => Promise<void> }) {
  const { profile } = useAuth();
  const { t } = useLang();
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [phone, setPhone] = useState(profile?.phone ?? '');
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setBusy(true);
    setOk(false);
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName, phone: phone || null })
      .eq('id', profile.id);
    if (!error) {
      setOk(true);
      await onSaved();
    }
    setBusy(false);
  };

  return (
    <form onSubmit={save} className="max-w-md space-y-3 rounded-3xl bg-white p-6 shadow-card ring-1 ring-charcoal/5">
      <input
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder={t.profile}
        className="w-full rounded-2xl bg-cream px-4 py-3 text-sm ring-1 ring-charcoal/10 outline-none focus:ring-2 focus:ring-primary-400"
      />
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="+998 90 123 45 67"
        className="w-full rounded-2xl bg-cream px-4 py-3 text-sm ring-1 ring-charcoal/10 outline-none focus:ring-2 focus:ring-primary-400"
      />
      <input
        value={profile?.email ?? ''}
        readOnly
        className="w-full rounded-2xl bg-cream/60 px-4 py-3 text-sm text-ink/50 ring-1 ring-charcoal/10"
      />
      {ok && <p className="rounded-xl bg-forest-50 px-4 py-2.5 text-sm text-forest-600">✓</p>}
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-2xl bg-primary-500 py-3 font-semibold text-white transition-colors hover:bg-primary-600 disabled:opacity-50"
      >
        {busy ? t.loading : t.dashboard}
      </button>
    </form>
  );
}
