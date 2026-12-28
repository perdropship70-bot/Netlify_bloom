export interface Product {
  id: number;
  name: string;
  category: 'home' | 'gadgets';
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

export const fmt = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });

const DAY = 24 * 60 * 60 * 1000;

/*
 * Demo catalog. In production these records are managed in Shopify —
 * keep the same shape when syncing.
 */
export const products: Product[] = [
  {
    id: 1,
    name: 'Barista Pro Espresso Machine',
    category: 'home',
    tagline: 'Café-grade coffee at home',
    description:
      'Start every morning with a perfect espresso. 20-bar pressure, automatic temperature control and a premium wood-accent design your guests will remember.',
    price: 349,
    oldPrice: 429,
    rating: 4.9,
    reviews: 214,
    images: [
      'https://images.pexels.com/photos/31918436/pexels-photo-31918436.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/302893/pexels-photo-302893.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/4349792/pexels-photo-4349792.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    badge: 'Hit',
    colors: ['#1F1B16', '#B08968', '#F97316'],
    stock: 8,
    sales: 1240,
    views: 18400,
    addedAt: Date.now() - 90 * DAY,
  },
  {
    id: 2,
    name: 'AeroBot Robot Vacuum',
    category: 'gadgets',
    tagline: 'Cleaning, fully automated',
    description:
      'LiDAR navigation, wet mopping and app control. Your home cleans itself while you are out. 180 minutes of battery life and a self-charging dock.',
    price: 589,
    oldPrice: 699,
    rating: 4.8,
    reviews: 167,
    images: [
      'https://images.pexels.com/photos/35147280/pexels-photo-35147280.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/7641488/pexels-photo-7641488.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/6856823/pexels-photo-6856823.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    badge: 'Popular',
    colors: ['#FFFFFF', '#1F1B16'],
    stock: 5,
    sales: 860,
    views: 24100,
    addedAt: Date.now() - 60 * DAY,
  },
  {
    id: 3,
    name: 'Pulse X Wireless Earbuds',
    category: 'gadgets',
    tagline: '40 hours of uninterrupted sound',
    description:
      'Active noise cancellation, transparency mode and USB-C fast charge. A 10-minute charge gives you 5 hours of listening. The featherlight shell never distracts.',
    price: 129,
    oldPrice: 159,
    rating: 4.7,
    reviews: 402,
    images: [
      'https://images.pexels.com/photos/33797659/pexels-photo-33797659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/8380417/pexels-photo-8380417.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/8858287/pexels-photo-8858287.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    badge: 'Bestseller',
    colors: ['#1F1B16', '#F97316', '#FFFFFF'],
    stock: 24,
    sales: 2480,
    views: 31200,
    addedAt: Date.now() - 120 * DAY,
  },
  {
    id: 4,
    name: 'Vortex Blender 1200W',
    category: 'home',
    tagline: 'Silky smoothies in 30 seconds',
    description:
      '6-blade stainless steel, a 1.8 L tritan jar and a 1200 W motor. Crushes ice and frozen fruit in seconds — smoothies, sauces and soups alike.',
    price: 89,
    rating: 4.6,
    reviews: 321,
    images: [
      'https://images.pexels.com/photos/19599327/pexels-photo-19599327.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/37283272/pexels-photo-37283272.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/19599328/pexels-photo-19599328.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    colors: ['#1F1B16', '#FFFFFF'],
    stock: 14,
    sales: 720,
    views: 9800,
    addedAt: Date.now() - 45 * DAY,
  },
  {
    id: 5,
    name: 'Aura Smart Watch',
    category: 'gadgets',
    tagline: 'Your health, on your wrist',
    description:
      'Heart rate, SpO2, sleep tracking and 100+ sport modes. GPS, 7-day battery and a 5ATM water-resistant shell. The bright AMOLED screen reads perfectly in any sun.',
    price: 169,
    oldPrice: 219,
    rating: 4.8,
    reviews: 258,
    images: [
      'https://images.pexels.com/photos/37735302/pexels-photo-37735302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/267391/pexels-photo-267391.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/5237706/pexels-photo-5237706.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    badge: 'New',
    colors: ['#F97316', '#1F1B16', '#DCEEE2'],
    stock: 11,
    sales: 540,
    views: 12600,
    addedAt: Date.now() - 7 * DAY,
  },
  {
    id: 6,
    name: 'Terra Ceramic Vase Set',
    category: 'home',
    tagline: 'Art for your shelf',
    description:
      'A set of three handmade vases in warm terracotta, cream and sand tones. Each one is unique — the glaze pattern never repeats. Dried stems included.',
    price: 46,
    rating: 4.9,
    reviews: 96,
    images: [
      'https://images.pexels.com/photos/26774901/pexels-photo-26774901.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/7302800/pexels-photo-7302800.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/26634882/pexels-photo-26634882.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    colors: ['#B08968', '#FDF8F2', '#1F1B16'],
    stock: 7,
    sales: 310,
    views: 5400,
    addedAt: Date.now() - 30 * DAY,
  },
  {
    id: 7,
    name: 'Lumen Smart Lamp',
    category: 'gadgets',
    tagline: 'Light that follows your mood',
    description:
      '16 million colors, app and voice control, circadian rhythm mode. A gentle wake-up glow in the morning, a calming light at night. Works with Google and Alexa.',
    price: 54,
    oldPrice: 69,
    rating: 4.5,
    reviews: 183,
    images: [
      'https://images.pexels.com/photos/30211188/pexels-photo-30211188.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/1552616/pexels-photo-1552616.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/5849392/pexels-photo-5849392.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    badge: 'New',
    colors: ['#1F1B16', '#FFFFFF'],
    stock: 19,
    sales: 480,
    views: 8900,
    addedAt: Date.now() - 3 * DAY,
  },
  {
    id: 8,
    name: 'Cozy Home Candle Set',
    category: 'home',
    tagline: 'Cloud-soft atmosphere at home',
    description:
      'Three hand-poured soy wax candles: vanilla, sandalwood and eucalyptus. Up to 45 hours of burn time with natural essential oils. Gift-wrapped as standard.',
    price: 22,
    rating: 4.8,
    reviews: 142,
    images: [
      'https://images.pexels.com/photos/18267927/pexels-photo-18267927.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/6798410/pexels-photo-6798410.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/6205910/pexels-photo-6205910.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    colors: ['#FDF8F2', '#B08968'],
    stock: 30,
    sales: 910,
    views: 7200,
    addedAt: Date.now() - 75 * DAY,
  },
  {
    id: 9,
    name: 'BoomBox Portable Speaker',
    category: 'gadgets',
    tagline: 'Big sound, anywhere',
    description:
      '360° stereo sound, IPX7 water protection and 24 hours of battery. In the garden, by the sea or in the kitchen — your own fiesta follows you.',
    price: 99,
    oldPrice: 119,
    rating: 4.6,
    reviews: 217,
    images: [
      'https://images.pexels.com/photos/7772558/pexels-photo-7772558.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/15485973/pexels-photo-15485973.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/11103381/pexels-photo-11103381.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    badge: 'Hit',
    colors: ['#1F1B16', '#F97316'],
    stock: 16,
    sales: 1050,
    views: 14300,
    addedAt: Date.now() - 50 * DAY,
  },
  {
    id: 10,
    name: 'PureAir Humidifier',
    category: 'gadgets',
    tagline: 'Breathe easy again',
    description:
      'Ultrasonic technology — the 5 L tank runs up to 40 hours and shuts off automatically when empty. Keeps your room at an ideal 50–60% humidity.',
    price: 74,
    rating: 4.7,
    reviews: 118,
    images: [
      'https://images.pexels.com/photos/7417504/pexels-photo-7417504.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/32079707/pexels-photo-32079707.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/12285893/pexels-photo-12285893.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    colors: ['#FFFFFF', '#DCEEE2'],
    stock: 9,
    sales: 260,
    views: 4100,
    addedAt: Date.now() - 20 * DAY,
  },
];

export const bestSeller = (list: Product[]) =>
  list.reduce((a, b) => (b.sales > a.sales ? b : a), list[0]);

export const mostViewed = (list: Product[]) =>
  list.reduce((a, b) => (b.views > a.views ? b : a), list[0]);

export const newest = (list: Product[]) =>
  list.reduce((a, b) => (b.addedAt > a.addedAt ? b : a), list[0]);

export const placeholderImages = {
  heroA:
    'https://images.pexels.com/photos/31918436/pexels-photo-31918436.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  heroB:
    'https://images.pexels.com/photos/35147280/pexels-photo-35147280.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  heroC:
    'https://images.pexels.com/photos/33797659/pexels-photo-33797659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export const testimonials = [
  {
    name: 'Nilufar A.',
    city: 'Tashkent',
    text: 'The espresso machine is superb! My morning coffee is now café quality. Delivery arrived the very next day, beautifully packaged.',
    rating: 5,
  },
  {
    name: 'Javohir T.',
    city: 'Samarkand',
    text: 'Got the robot vacuum and my family is amazed. The house cleans itself while we are out. The app works flawlessly.',
    rating: 5,
  },
  {
    name: 'Madina S.',
    city: 'Bukhara',
    text: 'The vase set turned out even lovelier than expected. Each piece feels like a handmade work of art. I order from Bloom Store with full confidence.',
    rating: 5,
  },
  {
    name: 'Sardor B.',
    city: 'Andijan',
    text: 'The ANC on these earbuds is so good you hear nothing on the subway. Fair price, five-star service.',
    rating: 4,
  },
];
