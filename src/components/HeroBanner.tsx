import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

export function HeroBanner() {
  return (
    <div className="relative w-full bg-gradient-to-b from-gray-100 to-white">
      <div className="max-w-[1500px] mx-auto relative">
        {/* Hero Image */}
        <div className="relative w-full h-[400px] overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1612703769284-0103b1e5ef70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBzaG9wcGluZyUyMGJhbm5lcnxlbnwxfHx8fDE3NTk3MjAyOTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Shopping Banner"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white"></div>
        </div>

        {/* Navigation Arrows */}
        <Button
          variant="ghost"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black w-12 h-24 rounded shadow-lg"
        >
          <ChevronLeft className="w-8 h-8" />
        </Button>
        <Button
          variant="ghost"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black w-12 h-24 rounded shadow-lg"
        >
          <ChevronRight className="w-8 h-8" />
        </Button>
      </div>
    </div>
  );
}
