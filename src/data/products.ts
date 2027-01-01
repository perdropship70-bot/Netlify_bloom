export interface Product {
  id: string;
  name: string;
  category: 'materials' | 'tools' | 'finishing' | 'equipment';
  tagline: string;
  description: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  images: string[];
  badge?: string;
  colors: string[];
  stock: number;
  sales: number;
  views: number;
  addedAt: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

import { fmtSum } from '@/lib/i18n';

export const fmt = fmtSum;

export const bestSeller = (list: Product[]) =>
  list.reduce((a, b) => (b.sales > a.sales ? b : a), list[0]);

export const mostViewed = (list: Product[]) =>
  list.reduce((a, b) => (b.views > a.views ? b : a), list[0]);

export const newest = (list: Product[]) =>
  list.reduce((a, b) => (b.addedAt > a.addedAt ? b : a), list[0]);

export const testimonials = [
  {
    name: 'Nilufar A.',
    city: 'Toshkent',
    text: 'Sement va g‘ishtni ertalab buyurtma qildim, ertasi kuni ertalab maydonda edi. Narxlar ham bozorda bergimdan past chiqdi.',
    rating: 5,
  },
  {
    name: 'Javohir T.',
    city: 'Samarqand',
    text: 'Perforator va beton aralashtirgichni oldim. Rasmiy kafolat borligi juda muhim — servis markazi to‘g‘ridan-to‘g‘ri bog‘landi.',
    rating: 5,
  },
  {
    name: 'Madina S.',
    name_note: 'designer',
    city: 'Buxoro',
    text: 'Granit plitkalar mukammal kelgan, bir donasi chiplagan — almashtirib berishdi, savol ham so‘rashdi. Mijozga qaramiz!',
    rating: 5,
  },
  {
    name: 'Sardor B.',
    city: 'Andijon',
    text: 'Kabel va forest bilan 0% bo‘lib to‘lash imkoniyati borligi kattalarga qulay. operator 10 daqiqada tasdiqlab berdi.',
    rating: 4,
  },
] as { name: string; city: string; text: string; rating: number }[];
