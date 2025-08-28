import type { Product, Order } from './types';

export const products: Product[] = [
  {
    id: 9,
    name: 'Tofu Press',
    price: 34.99,
    description: 'A sturdy and effective tofu press to remove water from tofu for a firmer texture. Perfect for frying or baking.',
    category: 'Kitchen',
    images: ['https://picsum.photos/seed/tofu/1000/1000', 'https://picsum.photos/seed/tofu2/1000/1000'],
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
    description: 'Disposable toilet cleaning wand refills. Keep your toilet bowl sparkling clean with these easy-to-use replacement heads.',
    category: 'Household',
    images: ['https://storage.googleapis.com/aip-dev-demos-internal-testing-gcp-us-central1/studio-agent-images/1723145889370_0.jpeg'],
    rating: 4.9,
    reviewCount: 500,
    createdAt: '2024-02-28T14:00:00Z',
    reviews: [
        { id: 5, author: 'CleanFreak', rating: 5, title: 'So convenient!', comment: 'These make toilet cleaning so much less of a chore. 10/10 would buy again.', createdAt: '2024-03-01T10:00:00Z' }
    ],
  },
  {
    id: 5,
    name: 'Studio Headphones',
    price: 199.50,
    description: 'Over-ear studio monitor headphones providing exceptional clarity and balanced sound. Designed for long mixing sessions with comfortable earcups.',
    category: 'Audio Equipment',
    images: ['https://picsum.photos/seed/headphones/1000/1000'],
    rating: 4.9,
    reviewCount: 412,
    createdAt: '2024-02-01T11:30:00Z',
    reviews: [],
  },
  {
    id: 3,
    name: 'Professional Microphone',
    price: 150.00,
    description: 'A condenser microphone that delivers studio-quality audio. Perfect for vocals, podcasts, and recording instruments. Includes a shock mount and pop filter.',
    category: 'Audio Equipment',
    images: ['https://picsum.photos/seed/mic/1000/1000'],
    rating: 4.7,
    reviewCount: 250,
    createdAt: '2024-01-10T09:00:00Z',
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
