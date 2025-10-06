import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { HeroBanner } from './components/HeroBanner';
import { CategoryCards } from './components/CategoryCards';
import { ProductSection } from './components/ProductSection';
import { Footer } from './components/Footer';

export default function App() {
  // Today's Deals
  const todaysDeals = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1643290369779-c6bec760cf18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBlbGVjdHJvbmljc3xlbnwxfHx8fDE3NTk3MjExMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'MacBook Pro 14" M3 Chip, 16GB RAM, 512GB SSD - Space Gray',
      price: '1,899.00',
      originalPrice: '2,499.00',
      rating: 4.8,
      reviews: 12453,
      badge: '24% OFF',
      prime: true,
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXN8ZW58MXx8fHwxNzU5NzQ4MDQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Premium Wireless Headphones with Active Noise Cancellation - Black',
      price: '249.99',
      originalPrice: '349.99',
      rating: 4.6,
      reviews: 8932,
      badge: '29% OFF',
      prime: true,
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1732998360037-4857039d77a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwZGV2aWNlfGVufDF8fHx8MTc1OTY1NjE0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Smartphone 5G - 256GB Storage, 6.7" Display, Triple Camera System',
      price: '899.00',
      originalPrice: '1,099.00',
      rating: 4.7,
      reviews: 15672,
      badge: '18% OFF',
      prime: true,
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1739287700815-7eef4abaab4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHdhdGNoJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTk2Nzc0OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Smart Watch Series 9 - GPS + Cellular, 45mm, Fitness Tracking',
      price: '429.00',
      originalPrice: '529.00',
      rating: 4.5,
      reviews: 6843,
      badge: '19% OFF',
      prime: true,
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1579535984712-92fffbbaa266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NTk2NjIwMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Professional DSLR Camera 24MP with 18-55mm Lens Kit',
      price: '649.00',
      originalPrice: '799.00',
      rating: 4.7,
      reviews: 4521,
      badge: '19% OFF',
      prime: true,
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1680039211156-66c721b87625?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrcGFjayUyMGJhZ3xlbnwxfHx8fDE3NTk3MzgzOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Premium Travel Backpack with USB Charging Port - Water Resistant',
      price: '59.99',
      originalPrice: '89.99',
      rating: 4.4,
      reviews: 11234,
      badge: '33% OFF',
      prime: true,
    },
  ];

  // Fashion & Accessories
  const fashionProducts = [
    {
      id: 7,
      image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzU5NzMzNTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Designer Cotton T-Shirt Collection - Pack of 3',
      price: '39.99',
      originalPrice: '59.99',
      rating: 4.3,
      reviews: 7654,
      prime: true,
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1656944227480-98180d2a5155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzfGVufDF8fHx8MTc1OTcwNzkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Athletic Running Sneakers - Breathable Mesh, Cushioned Sole',
      price: '79.99',
      rating: 4.6,
      reviews: 9821,
      prime: true,
    },
    {
      id: 9,
      image: 'https://images.unsplash.com/photo-1680039211156-66c721b87625?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrcGFjayUyMGJhZ3xlbnwxfHx8fDE3NTk3MzgzOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Leather Laptop Bag - Professional Business Briefcase',
      price: '129.99',
      originalPrice: '179.99',
      rating: 4.5,
      reviews: 3421,
      prime: true,
    },
    {
      id: 10,
      image: 'https://images.unsplash.com/photo-1739287700815-7eef4abaab4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHdhdGNoJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTk2Nzc0OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Luxury Analog Watch - Stainless Steel Band, Water Resistant',
      price: '199.00',
      rating: 4.4,
      reviews: 2156,
      prime: false,
    },
    {
      id: 11,
      image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzU5NzMzNTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Premium Denim Jeans - Slim Fit, Multiple Colors Available',
      price: '69.99',
      rating: 4.5,
      reviews: 8943,
      prime: true,
    },
    {
      id: 12,
      image: 'https://images.unsplash.com/photo-1656944227480-98180d2a5155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzfGVufDF8fHx8MTc1OTcwNzkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Casual Canvas Shoes - Comfortable Daily Wear Sneakers',
      price: '44.99',
      rating: 4.3,
      reviews: 6234,
      prime: true,
    },
  ];

  // Home & Kitchen
  const homeProducts = [
    {
      id: 13,
      image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3J8ZW58MXx8fHwxNzU5NzU1NDMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Modern Decorative Throw Pillows Set of 4 - Soft Velvet',
      price: '49.99',
      originalPrice: '79.99',
      rating: 4.6,
      reviews: 5432,
      prime: true,
    },
    {
      id: 14,
      image: 'https://images.unsplash.com/photo-1586208958839-06c17cacdf08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwYXBwbGlhbmNlc3xlbnwxfHx8fDE3NTk2OTk3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Stainless Steel Coffee Maker - 12 Cup Programmable Brewer',
      price: '89.99',
      rating: 4.5,
      reviews: 7821,
      prime: true,
    },
    {
      id: 15,
      image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3J8ZW58MXx8fHwxNzU5NzU1NDMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'LED Table Lamp with USB Charging Port - Touch Control Dimmable',
      price: '34.99',
      rating: 4.4,
      reviews: 4123,
      prime: true,
    },
    {
      id: 16,
      image: 'https://images.unsplash.com/photo-1586208958839-06c17cacdf08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwYXBwbGlhbmNlc3xlbnwxfHx8fDE3NTk2OTk3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Non-Stick Cookware Set - 10 Piece Professional Kitchen Set',
      price: '149.99',
      originalPrice: '249.99',
      rating: 4.7,
      reviews: 9234,
      badge: '40% OFF',
      prime: true,
    },
    {
      id: 17,
      image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3J8ZW58MXx8fHwxNzU5NzU1NDMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Elegant Wall Art Canvas Print Set - 3 Piece Abstract Design',
      price: '79.99',
      rating: 4.3,
      reviews: 2987,
      prime: true,
    },
    {
      id: 18,
      image: 'https://images.unsplash.com/photo-1586208958839-06c17cacdf08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwYXBwbGlhbmNlc3xlbnwxfHx8fDE3NTk2OTk3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Electric Kettle - 1.7L Fast Boil, Auto Shut-Off, Cordless',
      price: '29.99',
      rating: 4.5,
      reviews: 11567,
      prime: true,
    },
  ];

  // Books & More
  const bookProducts = [
    {
      id: 19,
      image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMHJlYWRpbmd8ZW58MXx8fHwxNzU5Njk5NzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Bestseller Fiction Novel - Hardcover Edition',
      price: '24.99',
      originalPrice: '32.99',
      rating: 4.8,
      reviews: 15234,
      prime: true,
    },
    {
      id: 20,
      image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMHJlYWRpbmd8ZW58MXx8fHwxNzU5Njk5NzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Business Strategy & Leadership - Complete Guide',
      price: '19.99',
      rating: 4.6,
      reviews: 8932,
      prime: true,
    },
    {
      id: 21,
      image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMHJlYWRpbmd8ZW58MXx8fHwxNzU5Njk5NzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Cooking Masterclass - Professional Recipes Collection',
      price: '29.99',
      rating: 4.7,
      reviews: 6421,
      prime: true,
    },
    {
      id: 22,
      image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMHJlYWRpbmd8ZW58MXx8fHwxNzU5Njk5NzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Science Fiction Trilogy Box Set - Award Winning Series',
      price: '44.99',
      originalPrice: '59.99',
      rating: 4.9,
      reviews: 12876,
      prime: true,
    },
    {
      id: 23,
      image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMHJlYWRpbmd8ZW58MXx8fHwxNzU5Njk5NzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Personal Development & Self-Help - Transform Your Life',
      price: '16.99',
      rating: 4.5,
      reviews: 9654,
      prime: true,
    },
    {
      id: 24,
      image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMHJlYWRpbmd8ZW58MXx8fHwxNzU5Njk5NzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Historical Biography - Inspiring Life Stories',
      price: '21.99',
      rating: 4.4,
      reviews: 5432,
      prime: true,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <CategoryNav />
      <HeroBanner />
      <CategoryCards />
      
      <div className="bg-white">
        <ProductSection title="Today's Deals" products={todaysDeals} />
        <ProductSection title="Fashion & Accessories" products={fashionProducts} />
        <ProductSection title="Home & Kitchen" products={homeProducts} />
        <ProductSection title="Books & More" products={bookProducts} />
      </div>

      <Footer />
    </div>
  );
}
