'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] md:h-screen md:min-h-[700px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/1920/1080?random=vr"
          alt="Person with VR headset"
          fill
          data-ai-hint="vr technology"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-left relative z-10">
        <div className="max-w-2xl">
          <div className="inline-block bg-accent/80 text-accent-foreground px-4 py-1 rounded-md text-sm font-medium mb-4">
            UNLOCK POTENTIAL
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            Empowering Innovation through Custom Software Solutions
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-200">
            Experience powerful digital transformation with our customized business-centric software solutions.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" variant='outline' className="text-lg bg-transparent border-white text-white hover:bg-white hover:text-primary rounded-full">
              <Link href="#services">
                Our Services
              </Link>
            </Button>
          </div>
        </div>
      </div>
       <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
          <div className="w-44 h-10 rounded-lg bg-accent/80 backdrop-blur-sm flex items-center justify-center">
            <p className="text-sm text-accent-foreground">This website uses cookies</p>
            <Button variant="link" className="text-accent-foreground underline pl-2">Accept</Button>
          </div>
        </div>
    </section>
  );
}
