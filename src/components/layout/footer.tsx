import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Image src="/kalyankari-logo.png" alt="Kalyankari" width={150} height={40} />
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/80">
              Kalyankari Softnet Pvt. Ltd. is a premium website building company dedicated to providing innovative software solutions.
            </p>
            <div className="flex space-x-4 mt-6">
              <Link href="#"><Facebook className="w-5 h-5 hover:text-accent" /></Link>
              <Link href="#"><Twitter className="w-5 h-5 hover:text-accent" /></Link>
              <Link href="#"><Linkedin className="w-5 h-5 hover:text-accent" /></Link>
              <Link href="#"><Instagram className="w-5 h-5 hover:text-accent" /></Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="#home" className="text-sm hover:text-accent">Home</Link></li>
              <li><Link href="#about" className="text-sm hover:text-accent">About Us</Link></li>
              <li><Link href="#services" className="text-sm hover:text-accent">Services</Link></li>
              <li><Link href="#portfolio" className="text-sm hover:text-accent">Portfolio</Link></li>
              <li><Link href="#contact" className="text-sm hover:text-accent">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Contact Info</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-start">
                <span className="w-6 text-accent">A:</span>
                <span>123 Tech Street, Silicon Valley, CA 95054</span>
              </li>
              <li className="flex items-center">
                <span className="w-6 text-accent">E:</span>
                <a href="mailto:info@kalyankarisoftnet.com" className="hover:text-accent">info@kalyankarisoftnet.com</a>
              </li>
              <li className="flex items-center">
                <span className="w-6 text-accent">P:</span>
                <a href="tel:+1234567890" className="hover:text-accent">+1 (234) 567-890</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Newsletter</h3>
            <p className="mt-4 text-sm text-primary-foreground/80">Subscribe to our newsletter for the latest updates.</p>
            <form className="mt-4 flex gap-2">
              <input type="email" placeholder="Your email" className="bg-primary-foreground/10 border border-primary-foreground/30 text-sm rounded-md px-3 py-2 w-full focus:ring-accent focus:border-accent" />
              <Button type="submit" variant="outline" className="bg-transparent border-accent text-accent hover:bg-accent hover:text-primary">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {year} Kalyankari Softnet Pvt. Ltd. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
