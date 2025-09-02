import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

const reasons = [
  'Expert Team of Developers',
  'Commitment to Quality & Excellence',
  'Transparent & Agile Process',
  'Customer-Centric Approach',
  'On-Time Project Delivery',
  'Affordable & Competitive Pricing',
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl font-extrabold text-primary font-headline tracking-tight sm:text-5xl">Why Choose Kalyankari Softnet?</h2>
            <p className="mt-6 text-lg text-foreground/80">
              We are a team of passionate developers, designers, and strategists dedicated to delivering exceptional digital products. Our commitment to innovation and quality ensures that we provide our clients with solutions that are not only effective but also future-proof.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0" />
                  <span className="font-medium">{reason}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://picsum.photos/800/600?random=team"
                alt="Kalyankari Softnet Team"
                width={800}
                height={600}
                data-ai-hint="team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
