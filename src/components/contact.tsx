'use client';

import { useActionState, useFormStatus } from 'react-dom';
import { useEffect, useActionState as useFormState } from 'react';
import Image from 'next/image';
import { handleContactSubmit } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Sending...' : 'Send Message'}
    </Button>
  );
}

export default function Contact() {
  const initialState = { message: '', errors: {}, success: false };
  const [state, dispatch] = useFormState(handleContactSubmit, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
    } else if (state.message && !state.success && state.errors) {
       toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-hyderabad');

  return (
    <section id="contact" className="py-16 sm:py-24 bg-card scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
            Get in Touch
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-foreground/70">
            Have questions? Send us a message or reach out on WhatsApp.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <Card>
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
              <CardDescription>We'll get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={dispatch} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Your Name" required />
                  {state.errors?.name && <p className="text-sm text-destructive mt-1">{state.errors.name[0]}</p>}
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" placeholder="Your Phone Number" required />
                  {state.errors?.phone && <p className="text-sm text-destructive mt-1">{state.errors.phone[0]}</p>}
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" placeholder="Your Message" required />
                  {state.errors?.message && <p className="text-sm text-destructive mt-1">{state.errors.message[0]}</p>}
                </div>
                <SubmitButton />
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <div className="relative h-64 w-full overflow-hidden rounded-lg shadow-md">
              {mapImage && (
                 <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    data-ai-hint={mapImage.imageHint}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
              )}
               <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <p className="text-white text-lg font-semibold">Our Delivery Area</p>
              </div>
            </div>
             <Button asChild size="lg" variant="accent" className="w-full bg-accent text-accent-foreground">
                <a href="https://wa.me/917995469350" target="_blank" rel="noopener noreferrer">
                  Contact on WhatsApp
                </a>
              </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
