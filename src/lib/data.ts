import type { Product, Order } from './types';

export const products: Product[] = [
  {
    id: 9,
    name: 'Tofu Press',
    price: 34.99,
    description: 'Tofu Press Stainless Steel- Tufu Maker Sqeezer Strainer with Adjustable Spring Pressure Compression, Extra-Firm Tofu in Minutes, Dishwasher Safe, Easy to Use & Clean, Perfect for Tofu, Paneer & Cheese',
    category: 'Kitchen',
    images: [
      "https://m.media-amazon.com/images/I/61K7B678aOL._AC_SL1500_.jpg"
    ],
    rating: 4.7,
    reviewCount: 180,
    createdAt: '2024-03-15T10:00:00Z',
    reviews: [
      { id: 4, author: 'VeganVibes', rating: 5, title: 'Game changer!', comment: 'My tofu has never been this firm. A must-have for any tofu lover.', createdAt: '2024-03-18T12:00:00Z' },
    ],
  },
  {
    id: 10,
    name: 'Toilet Wand Refills',
    price: 12.50,
    description: 'Toilet Wand Refills 50 Counts with 100 Pcs Disposable Gloves, Compatible with Most Brush Heads. Bathroom Toilet Cleaner for Cleaning Bowl, Sink, Bathtub and Floor. Keep your toilet bowl sparkling clean with these easy-to-use replacement heads.',
    category: 'Household',
    images: [
      "https://m.media-amazon.com/images/I/71MIzCyqeWL._AC_SL1080_.jpg"
    ],
    rating: 4.9,
    reviewCount: 500,
    createdAt: '2024-02-28T14:00:00Z',
    reviews: [
        { id: 5, author: 'CleanFreak', rating: 5, title: 'So convenient!', comment: 'These make toilet cleaning so much less of a chore. 10/10 would buy again.', createdAt: '2024-03-01T10:00:00Z' }
    ],
  },
  {
    id: 5,
    name: 'Yogurt Strainer Filter Maker 2.3 qt',
    price: 33.99,
    description: 'Yogurt strainer Filter Maker 2.3 qt with Fine nylon Mesh Greek Strainer with Lid, Removable Pressure Plate Used as Storage, 100% Bpa Free Container, Perfect for Making Paneer, Kefir, Tofu, Cheese',
    category: 'Kitchen',
    images: ['https://m.media-amazon.com/images/I/51Ni7IJGbyL._AC_SL1080_.jpg'],
    rating: 4.9,
    reviewCount: 412,
    createdAt: '2024-02-01T11:30:00Z',
    reviews: [],
  },
  {
    id: 3,
    name: '2 Pack Bamboo Food Storage Container Dispenser 3L',
    price: 29.99,
    description: '2 Pack Bamboo Food Storage Container Dispenser 3L Kitchen Organizers and Large Capacity Pantry Organization Storage For Cereal, Rice, Snacks',
    category: 'Kitchen',
    images: [
      'https://m.media-amazon.com/images/I/71ctonDVuhL._AC_SL1080_.jpg'
    ],
    rating: 4.7,
    reviewCount: 250,
    createdAt: '2024-01-10T09:00:00Z',
    reviews: [],
  },
  {
    id: 11,
    name: 'Titanium Cutting Board with Rotatable Handle',
    price: 9.99,
    description: 'Titanium Cutting Board with Rotatable Handle for Kitchen, Double Sided Stainless Steel & Food Grade Plastic with Juice Grooves, Easy to Clean Chopping Board for Meat, Vegetable and Fruits',
    category: 'Kitchen',
    images: ['https://m.media-amazon.com/images/I/51cuS0QZYiL._AC_.jpg'],
    rating: 4.8,
    reviewCount: 0,
    createdAt: '2025-09-05T10:00:00Z',
    reviews: [],
  },
];

export const orders: Order[] = [
  {
    id: 'ORD-001',
    date: '2023-11-15',
    status: 'Delivered',
    total: 34.99,
    items: [
      { name: 'Tofu Press', image: 'https://picsum.photos/seed/tofu/100/100', quantity: 1 },
    ],
  },
  {
    id: 'ORD-002',
    date: '2024-01-20',
    status: 'Processing',
    total: 199.50,
    items: [
      { name: 'Studio Headphones', image: 'https://picsum.photos/seed/headphones/100/100', quantity: 1 },
    ],
  },
  {
    id: 'ORD-003',
    date: '2023-09-02',
    status: 'Cancelled',
    total: 12.50,
    items: [
      { name: 'Toilet Wand Refills', image: 'https://picsum.photos/seed/wand/100/100', quantity: 1 },
    ],
  },
];
