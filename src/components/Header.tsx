import { Search, ShoppingCart, MapPin, User, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Header() {
  return (
    <header className="bg-[#131921] text-white sticky top-0 z-50">
      {/* Top Header */}
      <div className="border-b border-[#232f3e]">
        <div className="max-w-[1500px] mx-auto px-4 py-2 flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="lg:hidden text-white hover:bg-[#232f3e] hover:text-white p-2">
              <Menu className="w-6 h-6" />
            </Button>
            <div className="flex items-center gap-1 px-2 py-1 hover:outline outline-1 outline-white rounded cursor-pointer">
              <ShoppingCart className="w-8 h-8" />
              <span className="font-bold text-2xl">shop</span>
            </div>
          </div>

          {/* Deliver to */}
          <div className="hidden lg:flex items-center gap-1 px-2 py-1 hover:outline outline-1 outline-white rounded cursor-pointer">
            <MapPin className="w-5 h-5" />
            <div className="flex flex-col">
              <span className="text-xs text-gray-300">Deliver to</span>
              <span className="text-sm">Brazil</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 flex items-center max-w-3xl">
            <select className="bg-[#f3f3f3] text-gray-700 px-2 h-10 rounded-l border-none outline-none hidden md:block">
              <option>All</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home</option>
              <option>Books</option>
            </select>
            <Input 
              type="text" 
              placeholder="Search products..." 
              className="flex-1 h-10 border-none rounded-none bg-white text-black placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button className="h-10 rounded-l-none rounded-r bg-[#febd69] hover:bg-[#f3a847] text-black px-4">
              <Search className="w-5 h-5" />
            </Button>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Account */}
            <div className="hidden md:flex flex-col px-2 py-1 hover:outline outline-1 outline-white rounded cursor-pointer">
              <span className="text-xs text-gray-300">Hello, sign in</span>
              <span className="text-sm flex items-center gap-1">
                Account & Lists
              </span>
            </div>

            {/* Returns */}
            <div className="hidden lg:flex flex-col px-2 py-1 hover:outline outline-1 outline-white rounded cursor-pointer">
              <span className="text-xs text-gray-300">Returns</span>
              <span className="text-sm">& Orders</span>
            </div>

            {/* Cart */}
            <div className="flex items-center gap-1 px-2 py-1 hover:outline outline-1 outline-white rounded cursor-pointer relative">
              <div className="relative">
                <ShoppingCart className="w-8 h-8" />
                <span className="absolute -top-1 -right-1 bg-[#f08804] rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  3
                </span>
              </div>
              <span className="text-sm hidden md:block">Cart</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
