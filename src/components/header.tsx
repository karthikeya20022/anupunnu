'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';

interface HeaderProps {
  handleScroll: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const NavLink = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void }) => (
  <a
    href={href}
    onClick={onClick}
    className="text-foreground/80 transition-colors hover:text-foreground"
  >
    {children}
  </a>
);

export default function Header({ handleScroll }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScrollEvent = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScrollEvent);
    return () => {
      window.removeEventListener('scroll', handleScrollEvent);
    };
  }, []);

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#products', label: 'Products' },
    { href: '#about', label: 'About Us' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'bg-background/80 shadow-md backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <ShoppingCart className="h-8 w-8 text-primary" />
          <span className="text-lg font-bold text-foreground font-headline">
            Anupunnu Grocer
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} onClick={handleScroll}>
              {item.label}
            </NavLink>
          ))}
          <Button asChild variant="accent" className="bg-accent text-accent-foreground">
            <a href="https://wa.me/917995469350" target="_blank" rel="noopener noreferrer">
              Order Now
            </a>
          </Button>
          <Button asChild>
            <a href="#products" onClick={handleScroll}>
              Shop Now
            </a>
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background">
              <div className="flex h-full flex-col p-6">
                <div className="mb-8 flex items-center justify-between">
                     <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                        <ShoppingCart className="h-8 w-8 text-primary" />
                        <span className="text-lg font-bold">Anupunnu</span>
                    </Link>
                    <SheetClose asChild>
                         <Button variant="ghost" size="icon">
                            <X className="h-6 w-6" />
                             <span className="sr-only">Close menu</span>
                        </Button>
                    </SheetClose>
                </div>
                <nav className="flex flex-col gap-6 text-lg">
                  {navItems.map((item) => (
                    <SheetClose key={item.href} asChild>
                      <NavLink href={item.href} onClick={handleScroll}>
                        {item.label}
                      </NavLink>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-4">
                  <Button asChild variant="accent" size="lg" className="bg-accent text-accent-foreground">
                     <a href="https://wa.me/917995469350" target="_blank" rel="noopener noreferrer">
                        Order Now
                     </a>
                  </Button>
                   <SheetClose asChild>
                        <Button asChild size="lg">
                            <a href="#products" onClick={handleScroll}>Shop Now</a>
                        </Button>
                   </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
