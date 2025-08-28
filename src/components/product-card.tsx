'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ShoppingCart, Heart } from 'lucide-react';
import ProductStars from './product-stars';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="aspect-square overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              width={500}
              height={500}
              className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint="product image"
            />
          </div>
          <div className="p-4 border-t">
            <h3 className="text-lg font-medium truncate">{product.name}</h3>
            <div className="flex items-center mt-1">
              <ProductStars rating={product.rating} />
              <span className="text-xs text-muted-foreground ml-2">({product.reviewCount} reviews)</span>
            </div>
            <div className="flex justify-between items-center mt-3">
              <p className="text-xl font-bold">${product.price.toFixed(2)}</p>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="icon" onClick={handleAddToCart} aria-label="Add to cart">
                  <ShoppingCart className="h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={handleWishlistToggle} 
                  aria-label="Add to wishlist"
                  className={cn(isInWishlist(product.id) && 'text-red-500 border-red-500 hover:text-red-600 hover:border-red-600')}
                >
                  <Heart className={cn("h-5 w-5", isInWishlist(product.id) && "fill-current")} />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
