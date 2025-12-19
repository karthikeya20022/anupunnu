import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface HeroProps {
  handleScroll: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function Hero({ handleScroll }: HeroProps) {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-groceries');

  return (
    <section id="home" className="relative h-[80vh] min-h-[500px] w-full text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="container relative z-10 mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl font-headline">
          Fresh groceries delivered to your doorstep!
        </h1>
        <p className="mb-8 max-w-2xl text-lg text-gray-200 md:text-xl">
          Home delivery available across Hyderabad. Quality you can trust.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" variant="accent" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <a href="https://wa.me/917995469350" target="_blank" rel="noopener noreferrer">
              Order on WhatsApp
            </a>
          </Button>
          <Button asChild size="lg" variant="secondary" className="bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
            <a href="#products" onClick={handleScroll}>
              Explore Products
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
