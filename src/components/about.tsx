import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function About() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-delivery');

  return (
    <section id="about" className="py-16 sm:py-24 bg-card scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
              Your Friendly Neighborhood Grocer
            </h2>
            <p className="mt-4 text-lg text-foreground/80">
              Welcome to Anupunnu Home Grocery Store! We provide fresh groceries at the best prices. We deliver daily essentials straight to your home with flexible payment options — GPay, PhonePe, or Cash on delivery.
            </p>
          </div>
          <div className="relative h-64 md:h-80 w-full rounded-lg overflow-hidden shadow-xl">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
