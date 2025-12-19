import Link from 'next/link';
import { ShoppingCart, Facebook, Twitter, Instagram } from 'lucide-react';

interface FooterProps {
  handleScroll: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function Footer({ handleScroll }: FooterProps) {
  const quickLinks = [
    { href: '#home', label: 'Home' },
    { href: '#products', label: 'Products' },
    { href: '#about', label: 'About Us' },
    { href: '#contact', label: 'Contact' },
  ];

  const socialLinks = [
    { href: '#', icon: <Facebook className="h-5 w-5" />, label: 'Facebook' },
    { href: '#', icon: <Twitter className="h-5 w-5" />, label: 'Twitter' },
    { href: '#', icon: <Instagram className="h-5 w-5" />, label: 'Instagram' },
  ];

  return (
    <footer className="bg-primary/5 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-7 w-7 text-primary" />
            <span className="text-lg font-bold text-foreground">
              Anupunnu Grocer
            </span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
            {quickLinks.map(link => (
              <a 
                key={link.href} 
                href={link.href} 
                onClick={handleScroll}
                className="text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            {socialLinks.map(social => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="text-foreground/60 transition-colors hover:text-foreground"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-primary/10 pt-6 text-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Anupunnu Home Grocery Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
