import { Menu, Smartphone, Home, Laptop, BookOpen, Shirt, Watch, Camera } from 'lucide-react';
import { Button } from './ui/button';

const categories = [
  { icon: Menu, label: 'All' },
  { icon: Smartphone, label: 'Electronics' },
  { icon: Shirt, label: 'Fashion' },
  { icon: Home, label: 'Home & Kitchen' },
  { icon: BookOpen, label: 'Books' },
  { icon: Laptop, label: 'Computers' },
  { icon: Watch, label: 'Smart Watches' },
  { icon: Camera, label: 'Photography' },
];

export function CategoryNav() {
  return (
    <nav className="bg-[#232f3e] text-white">
      <div className="max-w-[1500px] mx-auto px-4 py-2">
        <div className="flex items-center gap-1 overflow-x-auto">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Button
                key={index}
                variant="ghost"
                className="text-white hover:bg-[#374151] hover:text-white whitespace-nowrap flex items-center gap-2 px-3"
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{category.label}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
