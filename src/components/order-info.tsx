import { Clock, Phone, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const InfoCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
  <Card className="text-center bg-background">
    <CardHeader className="flex flex-col items-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </div>
      <CardTitle className="text-xl font-headline">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-foreground/80">{children}</p>
    </CardContent>
  </Card>
);

export default function OrderInfo() {
  return (
    <section id="order-info" className="py-16 sm:py-24 bg-background/50 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
            How to Order
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-foreground/70">
            Simple, fast, and convenient.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <InfoCard icon={<Clock className="h-6 w-6" />} title="Order Timing">
            We are open for orders from <strong>8 AM to 8 PM</strong>, every day.
          </InfoCard>
          <InfoCard icon={<Phone className="h-6 w-6" />} title="WhatsApp Orders">
            Simply send your list to <br />
            <a href="https://wa.me/917995469350" className="font-bold text-primary hover:underline">7995469350</a>.
          </InfoCard>
          <InfoCard icon={<CreditCard className="h-6 w-6" />} title="Payment Options">
            We accept <strong>GPay, PhonePe, and Cash on Delivery</strong> for your convenience.
          </InfoCard>
        </div>
      </div>
    </section>
  );
}
