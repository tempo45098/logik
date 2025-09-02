'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-background z-0">
        <div className="absolute inset-0 bg-grid-slate-200 [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-primary font-headline">
            AI Rooted in Logic,
            <br />
            Guided by <span className="text-accent">Sutra.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
            LogikSutra AI is a digital solutions agency focused on innovation. We build intelligent web applications, mobile apps, and automation systems to propel your business forward.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button asChild size="lg" className="text-lg">
              <Link href="#contact">
                Start a Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg">
              <Link href="#services">
                Explore Services
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <style jsx>{`
        .bg-grid-slate-200 {
          background-image: url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><path fill="hsl(214 32% 91%)" fill-opacity=".4" d="M0 0h1v64H0zM0 0h64v1H0z"/></svg>');
        }
      `}</style>
    </section>
  );
}
