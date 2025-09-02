import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'QuantumLeap CRM',
    description: 'A next-generation CRM platform infused with AI to predict customer behavior and automate sales workflows.',
    imageUrl: 'https://picsum.photos/600/400?random=1',
    dataAiHint: 'web analytics',
    impact: '30% increase in sales efficiency',
    tags: ['Web App', 'AI', 'SaaS'],
  },
  {
    title: 'ConnectSphere Mobile',
    description: 'A social networking app for professionals designed to foster meaningful connections through intelligent matching.',
    imageUrl: 'https://picsum.photos/600/400?random=2',
    dataAiHint: 'mobile app',
    impact: '500K+ downloads in first year',
    tags: ['Mobile App', 'iOS', 'Android'],
  },
  {
    title: 'AutoFlow Integrator',
    description: 'An enterprise-grade integration platform that automates data synchronization across hundreds of different APIs.',
    imageUrl: 'https://picsum.photos/600/400?random=3',
    dataAiHint: 'automation platform',
    impact: '90% reduction in manual data entry',
    tags: ['Automation', 'API', 'Enterprise'],
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold text-primary font-headline tracking-tight sm:text-5xl">Our Work</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We take pride in the solutions we've built. Here's a glimpse of our impact.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="group overflow-hidden flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <div className="overflow-hidden">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    width={600}
                    height={400}
                    data-ai-hint={project.dataAiHint}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </CardHeader>
              <CardContent className="pt-6 flex-1 flex flex-col">
                <CardTitle className="text-2xl font-bold font-headline">{project.title}</CardTitle>
                <p className="mt-2 text-foreground/80 flex-1">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </div>
              </CardContent>
              <CardFooter>
                <div className="w-full">
                  <div className="text-sm font-semibold text-accent flex items-center">
                    <ArrowUpRight className="h-4 w-4 mr-1" />
                    <span>{project.impact}</span>
                  </div>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
