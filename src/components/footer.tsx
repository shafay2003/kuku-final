import Link from 'next/link';
import { ShoppingBag, Twitter, Facebook, Instagram } from 'lucide-react';
import { Button } from './ui/button';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <ShoppingBag className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">KukuStore</span>
            </Link>
            <p className="text-sm">Your one-stop shop for everything you need.</p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon"><Twitter className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon"><Facebook className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon"><Instagram className="h-5 w-5" /></Button>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop" className="hover:text-primary">New Arrivals</Link></li>
              <li><Link href="/shop" className="hover:text-primary">Best Sellers</Link></li>
              <li><Link href="/shop" className="hover:text-primary">Kitchen</Link></li>
              <li><Link href="/shop" className="hover:text-primary">Novelty</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-primary">FAQ</Link></li>
              <li><Link href="/shipping" className="hover:text-primary">Shipping & Returns</Link></li>
              <li><Link href="/account" className="hover:text-primary">Track Order</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary">Careers</Link></li>
              <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} KukuStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
