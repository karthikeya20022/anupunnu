'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { getSuggestedProducts } from '@/ai/flows/ai-suggested-products';
import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from './ui/skeleton';
import { Lightbulb } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

interface AiSuggestionsProps {
  currentProductId: string;
  cartProductIds: string[];
  allProducts: Product[];
  onProductClick: (product: Product) => void;
}

export default function AiSuggestions({ currentProductId, cartProductIds, allProducts, onProductClick }: AiSuggestionsProps) {
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchSuggestions() {
      setIsLoading(true);
      try {
        const suggestedIds = await getSuggestedProducts({ currentProductId, cartProductIds });
        const suggestions = allProducts.filter(p => suggestedIds.includes(p.id) && p.id !== currentProductId);
        setSuggestedProducts(suggestions.slice(0, 5)); // Limit to 5 suggestions
      } catch (error) {
        console.error('Failed to get AI suggestions:', error);
        setSuggestedProducts([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSuggestions();
  }, [currentProductId, cartProductIds, allProducts]);

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-accent" />
        You might also like
      </h3>
      {isLoading ? (
        <div className="flex space-x-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-24 w-24 rounded-lg" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>
      ) : suggestedProducts.length > 0 ? (
        <Carousel opts={{ align: "start", loop: true }} className="w-full max-w-sm sm:max-w-md md:max-w-lg">
          <CarouselContent className="-ml-2">
            {suggestedProducts.map((product) => (
              <CarouselItem key={product.id} className="pl-2 basis-1/2 md:basis-1/3">
                <div className="p-1">
                  <Card 
                    className="overflow-hidden cursor-pointer group" 
                    onClick={() => onProductClick(product)}
                  >
                    <CardContent className="p-0 flex flex-col items-center justify-center aspect-square relative">
                       <Image
                          src={product.imageUrl}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          sizes="33vw"
                       />
                       <div className="absolute bottom-0 w-full bg-black/40 text-white p-1 text-center">
                          <p className="text-xs font-semibold truncate">{product.name}</p>
                       </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      ) : (
        <p className="text-sm text-foreground/60">No suggestions available right now.</p>
      )}
    </div>
  );
}
