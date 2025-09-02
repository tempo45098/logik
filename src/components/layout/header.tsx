'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#about', label: 'About Us' },
  { href: '/#portfolio', label: 'Portfolio' },
  { href: '/#career', label: 'Career' },
  { 
    label: 'Service', 
    hasDropdown: true,
    dropdownItems: [
        { href: '/services/web-designing', label: 'Web Designing' },
        { href: '/services/web-development', label: 'Web Development' },
        { href: '/services/ai-powered-chatbots', label: 'AI-Powered Chatbots' },
        { href: '/services/e-commerce', label: 'E-Commerce' },
        { href: '/services/cloud-services', label: 'Cloud Services' },
        { href: '/services/devops-services', label: 'Devops Services' },
        { href: '/services/custom-ai-development', label: 'Custom AI Development' },
        { href: '/services/app-development', label: 'App Development' },
    ]
  },
  { href: '/#contact', label: 'Contact Us' },
];

function WhatsappIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21.44 12.33C21.44 7.03 17.13 2.72 11.83 2.72C6.53 2.72 2.22 7.03 2.22 12.33C2.22 15.01 3.23 17.4 4.88 19.15L3.43 21.28L5.63 20.3C7.29 21.42 9.46 22.06 11.83 22.06H11.84C17.14 22.06 21.45 17.75 21.45 12.45L21.44 12.33Z" strokeMiterlimit="10"/>
      <path d="M15.42 14.43C15.22 14.83 14.33 15.26 13.92 15.36C13.51 15.46 12.94 15.44 12.51 15.24C12.08 15.04 11.23 14.71 10.22 13.78C9.01001 12.65 8.18001 11.28 8.02001 10.98C7.86001 10.68 8.01001 10.43 8.16001 10.28C8.29001 10.15 8.44001 9.99002 8.60001 9.82002C8.74001 9.67002 8.81001 9.54002 8.91001 9.33002C9.01001 9.12002 8.96001 8.92002 8.86001 8.71002C8.76001 8.51002 8.21001 7.17002 7.97001 6.67002C7.73001 6.17002 7.49001 6.24002 7.32001 6.23002H7.03001C6.74001 6.23002 6.45001 6.30002 6.19001 6.55002C5.93001 6.80002 5.25001 7.41002 5.25001 8.59002C5.25001 9.77002 6.22001 10.89 6.37001 11.09C6.52001 11.29 8.24001 13.97 10.92 15.21C13.06 16.16 13.62 15.96 14.07 15.91C14.52 15.86 15.44 15.34 15.69 14.73C15.94 14.12 15.94 13.6 15.84 13.45C15.74 13.3 15.62 13.25 15.42 13.15" strokeMiterlimit="10"/>
    </svg>
  );
}


function GridIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></svg>
  )
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="bg-primary text-primary-foreground text-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-10">
          <p className='hidden md:block'>
            LogikSutra AI Is One Of The Premium Website Building Company In Your Area !!
          </p>
          <Link href="#" className="flex items-center gap-2 hover:text-accent">
            Join With Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300',
          isScrolled || isOpen ? 'bg-primary/90 backdrop-blur-lg border-b border-primary-foreground/20' : 'bg-primary'
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center">
              <Image src="/kalyankari-logo.png" alt="LogikSutra AI" width={180} height={45} className='brightness-0 invert'/>
            </Link>

            <nav className="hidden lg:flex items-center space-x-6">
              {navLinks.map((link) => (
                 link.hasDropdown ? (
                    <DropdownMenu key={link.label}>
                      <DropdownMenuTrigger asChild>
                         <a
                          className={cn(
                            "flex items-center text-primary-foreground/80 hover:text-accent transition-colors font-medium cursor-pointer"
                          )}
                        >
                          {link.label}
                          <ChevronDown className="h-4 w-4 ml-1" />
                        </a>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        {link.dropdownItems?.map((item) => (
                          <DropdownMenuItem key={item.href} asChild>
                            <Link href={item.href}>{item.label}</Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href!}
                      className={cn(
                        "flex items-center text-primary-foreground/80 hover:text-accent transition-colors font-medium",
                        link.href === '/' && 'text-accent'
                      )}
                    >
                      {link.label}
                    </Link>
                  )
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-2">
              <Button asChild className='rounded-full bg-accent hover:bg-accent/90 text-accent-foreground'>
                <Link href="#">
                  <WhatsappIcon />
                  Get Started
                </Link>
              </Button>
              <Button variant="outline" size="icon" className='rounded-full border-accent text-accent hover:bg-accent hover:text-primary'>
                <GridIcon />
              </Button>
            </div>

            <div className="lg:hidden">
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X className="h-6 w-6 text-primary-foreground" /> : <Menu className="h-6 w-6 text-primary-foreground" />}
                <span className="sr-only">Toggle menu</span>
              </Button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden pb-4 absolute top-20 left-0 w-full bg-primary/90 backdrop-blur-lg border-b border-primary-foreground/20">
            <nav className="flex flex-col items-center space-y-4 pt-4">
              {navLinks.map((link) => (
                link.hasDropdown ? (
                    <div key={link.label} className="text-center">
                         <a
                            onClick={(e) => {
                                const submenu = e.currentTarget.nextElementSibling;
                                if(submenu) {
                                    submenu.classList.toggle('hidden');
                                }
                            }}
                            className={cn(
                                "flex items-center text-lg text-primary-foreground/80 hover:text-accent transition-colors font-medium cursor-pointer"
                            )}
                            >
                            {link.label}
                            <ChevronDown className="h-4 w-4 ml-1" />
                        </a>
                        <div className="hidden flex-col items-center space-y-2 mt-2">
                            {link.dropdownItems?.map((item) => (
                                <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="text-primary-foreground/80 hover:text-accent text-base">
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  onClick={() => setIsOpen(false)}
                   className={cn(
                    "flex items-center text-lg text-primary-foreground/80 hover:text-accent transition-colors font-medium",
                    link.href === '/' && 'text-accent'
                  )}
                >
                  {link.label}
                </Link>
                )
              ))}
              <div className="flex flex-col items-center gap-4 mt-4">
                 <Button asChild className='rounded-full bg-accent hover:bg-accent/90 text-accent-foreground'>
                  <Link href="#">
                    <WhatsappIcon />
                    Get Started
                  </Link>
                </Button>
                <Button variant="outline" size="icon" className='rounded-full border-accent text-accent hover:bg-accent hover:text-primary'>
                  <GridIcon />
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
