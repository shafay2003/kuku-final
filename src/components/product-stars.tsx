import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductStarsProps {
  rating: number;
  className?: string;
}

export default function ProductStars({ rating, className }: ProductStarsProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className={cn("flex items-center", className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="w-4 h-4 text-yellow-400 fill-current" />
      ))}
      {halfStar && (
        <div className="relative w-4 h-4">
          <Star className="absolute w-4 h-4 text-yellow-400" style={{ clipPath: 'inset(0 50% 0 0)' }} fill="currentColor" />
          <Star className="w-4 h-4 text-gray-300" />
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      ))}
    </div>
  );
}
