import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ShoppingCart } from 'lucide-react';
import AiSuggestions from './ai-suggestions';

interface ProductDetailProps {
  product: Product;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onAddToCart: (product: Product) => void;
  cart: Product[];
  allProducts: Product[];
}

export function ProductDetail({ product, isOpen, onOpenChange, onAddToCart, cart, allProducts }: ProductDetailProps) {
  const cartProductIds = cart.map((p) => p.id);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-2">
          <div className="relative aspect-square rounded-lg overflow-hidden">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col">
            <DialogHeader>
              <DialogTitle className="text-3xl font-bold font-headline mb-2">{product.name}</DialogTitle>
              <DialogDescription className="text-base text-foreground/80 mb-4">{product.description}</DialogDescription>
            </DialogHeader>

            <p className="text-3xl font-bold text-primary my-4">₹{product.price.toFixed(2)}</p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4 mb-6">
              <Button size="lg" onClick={() => onAddToCart(product)}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button asChild size="lg" variant="accent" className="bg-accent text-accent-foreground">
                <a href="https://wa.me/917995469350" target="_blank" rel="noopener noreferrer">
                  Buy Now
                </a>
              </Button>
            </div>
            
            <div className="mt-auto pt-6 border-t">
              <AiSuggestions
                currentProductId={product.id}
                cartProductIds={cartProductIds}
                allProducts={allProducts}
                onProductClick={(p) => console.log('Suggestion clicked', p)} // In a real app, this would change the content of the dialog
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
