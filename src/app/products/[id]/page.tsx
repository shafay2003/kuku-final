'use client';

import { use } from 'react';
import { products } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ProductStars from '@/components/product-stars';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Textarea } from '@/components/ui/textarea';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();
  const [reviews, setReviews] = useState(product.reviews);
  const [selectedRating, setSelectedRating] = useState(0);

  if (!product) {
    notFound();
  }
  
  const handleReviewSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const comment = form.elements.namedItem('comment')?.value;
    if (!selectedRating || !comment) return;
    const newReview = {
      id: Date.now(),
      author: 'Anonymous',
      rating: selectedRating,
      title: 'User Review',
      comment,
      createdAt: new Date().toISOString(),
    };
    setReviews([newReview, ...reviews]);
    toast({
      title: 'Review Submitted',
      description: 'Thank you for your feedback!',
    });
    setSelectedRating(0);
    form.reset();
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
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <Carousel className="w-full">
          <CarouselContent>
            {product.images.map((image, index) => (
              <CarouselItem key={index}>
                <Card className="overflow-hidden">
                  <CardContent className="p-0 aspect-square">
                    <Image
                      src={image}
                      alt={`${product.name} image ${index + 1}`}
                      width={800}
                      height={800}
                      className="h-full w-full object-cover"
                      data-ai-hint="product image"
                    />
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>

        <div className="space-y-6">
          <h1 className="text-4xl font-bold tracking-tight">{product.name}</h1>
          <div className="flex items-center space-x-2">
            <ProductStars rating={product.rating} />
            <span className="text-muted-foreground text-sm">{product.reviewCount} reviews</span>
          </div>
          <p className="text-3xl font-semibold">${product.price.toFixed(2)}</p>
          <p className="text-lg text-muted-foreground">{product.description}</p>
          <Separator />
          <div className="flex items-center gap-4">
            <Button size="lg" className="flex-1" onClick={() => addToCart(product)} style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}>
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
            <Button size="lg" variant="outline" onClick={handleWishlistToggle} className={cn('flex-1', isInWishlist(product.id) && 'text-red-500 border-red-500 hover:text-red-600 hover:border-red-600')}>
              <Heart className={cn("mr-2 h-5 w-5", isInWishlist(product.id) && "fill-current")} />
              {isInWishlist(product.id) ? 'In Wishlist' : 'Add to Wishlist'}
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-3xl font-bold mb-8">Customer Reviews</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            {reviews.map((review) => (
              <Card key={review.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{review.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">by {review.author} on {new Date(review.createdAt).toLocaleDateString()}</p>
                    </div>
                    <ProductStars rating={review.rating} />
                  </div>
                </CardHeader>
                <CardContent>
                  <p>{review.comment}</p>
                </CardContent>
              </Card>
            ))}
            {reviews.length === 0 && <p className="text-muted-foreground">No reviews yet. Be the first!</p>}
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Write a Review</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleReviewSubmit}>
                  <div>
                    <label className="font-medium">Rating</label>
                    <div className="flex items-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-6 h-6 cursor-pointer ${selectedRating > i ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                          onClick={() => setSelectedRating(i + 1)}
                          fill={selectedRating > i ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                  </div>
                  <Textarea name="comment" placeholder="Share your thoughts..." rows={5} required />
                  <Button type="submit" className="w-full">Submit Review</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
