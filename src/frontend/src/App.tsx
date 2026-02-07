import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryTabs from './components/CategoryTabs';
import ProductGrid from './components/ProductGrid';
import DiscountsSection from './components/DiscountsSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductDetailDialog from './components/ProductDetailDialog';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';
import type { Product } from './backend';
import { Category } from './backend';

function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-background">
        <Header onCartClick={() => setIsCartOpen(true)} />
        <main>
          <Hero />
          <div className="container mx-auto px-4 py-8">
            <CategoryTabs selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
            <ProductGrid 
              category={selectedCategory} 
              onProductClick={setSelectedProduct}
            />
          </div>
          <DiscountsSection />
        </main>
        <Footer />
        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <ProductDetailDialog 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)}
        />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
