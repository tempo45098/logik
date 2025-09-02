import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CodeXml, GitMerge, Smartphone } from 'lucide-react';

const services = [
  {
    icon: <CodeXml className="h-10 w-10 text-accent" />,
    title: 'Web Development',
    description: 'We build fast, responsive, and scalable web applications tailored to your business needs, from stunning marketing sites to complex enterprise platforms.',
  },
  {
    icon: <Smartphone className="h-10 w-10 text-accent" />,
    title: 'App Development',
    description: 'Crafting intuitive and high-performance mobile apps for both iOS and Android. We turn your ideas into engaging mobile experiences for your users.',
  },
  {
    icon: <GitMerge className="h-10 w-10 text-accent" />,
    title: 'Automation & Integration',
    description: 'Streamline your workflows and connect your systems. We provide automation and integration solutions that save time, reduce errors, and boost efficiency.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold text-primary font-headline tracking-tight sm:text-5xl">Our Expertise</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We deliver cutting-edge digital solutions designed to solve complex challenges and drive growth for your business.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col text-center items-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center">
                <div className="bg-accent/10 p-4 rounded-full">
                  {service.icon}
                </div>
                <CardTitle className="mt-4 text-2xl font-bold font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
