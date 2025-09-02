import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface ServicePageProps {
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  features: string[];
}

export default function ServicePage({ title, description, imageUrl, imageHint, features }: ServicePageProps) {
  return (
    <div className="bg-background">
      <section className="relative py-20 md:py-32 flex items-center bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-3xl text-center mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-primary font-headline">
              {title}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/80">
              {description}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-extrabold text-primary font-headline tracking-tight sm:text-4xl">Key Features</h2>
              <p className="mt-4 text-lg text-foreground/80">
                Our {title.toLowerCase()} service includes a range of features to ensure the best possible outcome for your project.
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-accent flex-shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={imageUrl}
                  alt={title}
                  width={800}
                  height={600}
                  data-ai-hint={imageHint}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

       <section id="contact-promo" className="py-20 sm:py-24 bg-secondary">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl font-extrabold text-primary">
                        Ready to Start Your Project?
                    </h2>
                    <p className="mt-4 text-lg text-foreground/80">
                        Let's discuss how our {title.toLowerCase()} service can help you achieve your goals. Contact us today for a free consultation.
                    </p>
                    <div className="mt-8">
                        <a href="/#contact" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-accent hover:bg-accent/90">
                            Get in Touch
                        </a>
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
}
