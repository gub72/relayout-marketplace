import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Star } from 'lucide-react';

interface ProductCardProps {
  image: string;
  title: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviews: number;
  badge?: string;
  prime?: boolean;
}

export function ProductCard({
  image,
  title,
  price,
  originalPrice,
  rating,
  reviews,
  badge,
  prime = false,
}: ProductCardProps) {
  return (
    <Card className="group cursor-pointer hover:shadow-lg transition-shadow duration-200 border border-gray-200">
      <CardContent className="p-4">
        {/* Image */}
        <div className="relative aspect-square mb-3 overflow-hidden rounded">
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
          {badge && (
            <Badge className="absolute top-2 left-2 bg-red-600 hover:bg-red-700 text-white">
              {badge}
            </Badge>
          )}
        </div>

        {/* Title */}
        <h3 className="text-sm line-clamp-2 mb-2 h-10">{title}</h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating)
                    ? 'fill-[#f59e0b] text-[#f59e0b]'
                    : 'fill-gray-200 text-gray-200'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-blue-600">{reviews.toLocaleString()}</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-2xl">${price}</span>
          {originalPrice && (
            <span className="text-sm text-gray-500 line-through">${originalPrice}</span>
          )}
        </div>

        {/* Prime Badge */}
        {prime && (
          <div className="flex items-center gap-1">
            <Badge variant="secondary" className="bg-[#00a8e1] hover:bg-[#0095c7] text-white text-xs px-2">
              prime
            </Badge>
            <span className="text-xs text-gray-600">FREE Delivery</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
