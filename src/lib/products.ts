import { useEffect, useState } from 'react';
import type { Product, CartItem } from '@/data/products';
import { supabase } from '@/lib/supabase';

/* Map DB row (snake_case, localized columns) to the frontend Product shape. */
export interface DbProduct {
  id: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  name_tr: string;
  description_uz: string;
  description_ru: string;
  description_en: string;
  description_tr: string;
  category: 'materials' | 'tools' | 'finishing' | 'equipment';
  price: number;
  old_price: number | null;
  image: string;
  images: string[];
  stock: number;
  rating: number;
  reviews: number;
  sales: number;
  views: number;
  badge: string | null;
  created_at: string;
}

import type { Lang } from '@/lib/i18n';

export function dbToProduct(row: DbProduct, lang: Lang): Product {
  const key = lang as 'uz' | 'ru' | 'en' | 'tr';
  return {
    id: row.id,
    name: row[`name_${key}`] ?? row.name_uz,
    category: row.category,
    tagline: row[`description_${key}`]?.split('.')[0] ?? '',
    description: row[`description_${key}`] ?? '',
    price: Number(row.price),
    oldPrice: row.old_price ? Number(row.old_price) : undefined,
    rating: Number(row.rating),
    reviews: row.reviews,
    images: row.images?.length ? row.images : [row.image],
    badge: row.badge ?? undefined,
    colors: ['#1F1B16'],
    stock: row.stock,
    sales: row.sales,
    views: row.views,
    addedAt: new Date(row.created_at).getTime(),
  };
}

export async function fetchProducts(lang: Lang): Promise<Product[]> {
  const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return (data as DbProduct[]).map((row) => dbToProduct(row, lang));
}

export async function saveCart(userId: string, items: CartItem[]) {
  localStorage.setItem(`cart_${userId}`, JSON.stringify(items));
}

export function loadCart(userId: string): CartItem[] {
  try {
    const raw = localStorage.getItem(`cart_${userId}`);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function useProducts(lang: Lang) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetchProducts(lang)
      .then((rows) => {
        if (alive) {
          setProducts(rows);
          setError(null);
        }
      })
      .catch(() => {
        if (alive) setError('network');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [lang]);

  return { products, loading, error };
}
