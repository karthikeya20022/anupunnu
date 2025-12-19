'use client';

import type React from 'react';
import { useState } from 'react';
import type { Product } from '@/lib/types';
import { products as allProducts } from '@/lib/products';

import Header from '@/components/header';
import Hero from '@/components/hero';
import About from '@/components/about';
import ProductsSection from '@/components/products';
import OrderInfo from '@/components/order-info';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import { ProductDetail } from '@/components/product-detail';

export default function Home() {
  const [cart, setCart] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductDetailOpen, setIsProductDetailOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.href;
    const targetId = href.replace(/.*#/, '');
    const elem = document.getElementById(targetId);
    elem?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductDetailOpen(true);
  };

  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => [...prevCart, product]);
    // Optionally close the detail view after adding to cart,
    // or show a notification. For now, we'll keep it open.
  };

  const closeProductDetail = () => {
    setIsProductDetailOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header handleScroll={handleScroll} />
      <main className="flex-1">
        <Hero handleScroll={handleScroll} />
        <ProductsSection
          onProductClick={handleProductClick}
          onAddToCart={handleAddToCart}
        />
        <About />
        <OrderInfo />
        <Contact />
      </main>
      <Footer handleScroll={handleScroll} />

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          isOpen={isProductDetailOpen}
          onOpenChange={closeProductDetail}
          onAddToCart={handleAddToCart}
          cart={cart}
          allProducts={allProducts}
        />
      )}
    </div>
  );
}
