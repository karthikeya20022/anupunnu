'use client';

import { useState } from 'react';
import { products as allProducts, categories } from '@/lib/products';
import type { Product } from '@/lib/types';
import ProductCard from './product-card';
import { Button } from './ui/button';
import { Package } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductsSectionProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductsSection({ onProductClick, onAddToCart }: ProductsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  return (
    <section id="products" className="py-16 sm:py-24 bg-background/50 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline flex items-center justify-center gap-2">
            <Package className="h-8 w-8 text-primary" />
            Our Products
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-foreground/70">
            Freshly sourced and delivered with care.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              className={cn(
                'rounded-full',
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-card-foreground'
              )}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={onProductClick}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
