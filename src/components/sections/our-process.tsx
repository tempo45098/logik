import { Card } from '@/components/ui/card';
import { Lightbulb, Wrench, Rocket, DraftingCompass } from 'lucide-react';

const processSteps = [
  {
    icon: <Lightbulb className="h-10 w-10 text-accent" />,
    title: '1. Discovery & Planning',
    description: 'We start by understanding your vision, goals, and requirements to create a detailed project roadmap.',
  },
  {
    icon: <DraftingCompass className="h-10 w-10 text-accent" />,
    title: '2. Design & Prototyping',
    description: 'Our team designs intuitive user interfaces and creates prototypes to visualize the end product.',
  },
  {
    icon: <Wrench className="h-10 w-10 text-accent" />,
    title: '3. Development & Testing',
    description: 'We build the application with clean code and rigorously test for quality, performance, and security.',
  },
  {
    icon: <Rocket className="h-10 w-10 text-accent" />,
    title: '4. Deployment & Support',
    description: 'We handle the deployment and provide ongoing support to ensure your application runs smoothly.',
  },
];

export default function OurProcess() {
  return (
    <section id="process" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold text-primary font-headline tracking-tight sm:text-5xl">Our Process</h2>
          <p className="mt-4 text-lg text-foreground/80">
            A streamlined approach to deliver exceptional results, every time.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <Card key={index} className="p-8 text-center items-center flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-accent/10 p-4 rounded-full mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold font-headline mb-2">{step.title}</h3>
              <p className="text-foreground/80">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
