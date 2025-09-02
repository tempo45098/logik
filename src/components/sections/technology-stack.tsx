'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Laptop, Smartphone, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const webDev = [
    { name: 'React.js & Angular' },
    { name: 'Node.js & Express' },
    { name: 'HTML5, CSS3, JavaScript' },
    { name: 'Progressive Web Apps' },
    { name: 'Responsive Design' },
];

const mobileDev = [
    { name: 'React Native' },
    { name: 'Flutter & Dart' },
    { name: 'Swift & Kotlin' },
    { name: 'Xamarin' },
    { name: 'Ionic Framework' },
];

const cloudSolutions = [
    { name: 'AWS' },
    { name: 'Azure' },
    { name: 'Google Cloud Platform' },
    { name: 'Docker & Kubernetes' },
    { name: 'Serverless Computing' },
];

const techSections = [
  {
    icon: <Laptop className="h-10 w-10 text-accent" />,
    title: 'Web Development',
    description: 'Modern web applications built with the latest technologies',
    items: webDev,
  },
  {
    icon: <Smartphone className="h-10 w-10 text-accent" />,
    title: 'Mobile Development',
    description: 'Cross-platform mobile solutions for iOS and Android',
    items: mobileDev,
  },
  {
    icon: <Cloud className="h-10 w-10 text-accent" />,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and deployment services',
    items: cloudSolutions,
  },
];


const useAnimateOnInView = () => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return { ref, isInView };
};


export default function TechnologyStack() {
    const { ref, isInView } = useAnimateOnInView();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: 'spring',
                stiffness: 50,
                damping: 20,
            },
        },
    };

    const listItemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5,
            },
        },
    };


  return (
    <section id="tech-stack" className="py-20 sm:py-32 bg-secondary" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-4xl font-extrabold text-primary font-headline tracking-tight sm:text-5xl">Our Technology Stack</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Comprehensive IT solutions powered by cutting-edge technologies and innovative approaches to drive your business forward in the digital age.
          </p>
        </motion.div>
        <motion.div 
            className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
        >
          {techSections.map((section, index) => (
            <motion.div key={index} variants={cardVariants}>
                 <Card className="flex flex-col p-6 shadow-lg hover:shadow-2xl transition-all duration-500 h-full border-accent/20 hover:border-accent/60 group">
                    <CardHeader className="items-start p-0">
                        <div className="bg-accent/10 p-4 rounded-full mb-4 transition-transform duration-500 group-hover:scale-110">
                        {section.icon}
                        </div>
                        <CardTitle className="text-xl font-bold font-headline text-accent">{section.title.toUpperCase()}</CardTitle>
                        <p className="text-foreground/70 text-sm mt-1">{section.description}</p>
                    </CardHeader>
                    <CardContent className="p-0 mt-6 flex-grow">
                        <motion.ul 
                            className="space-y-3"
                            variants={containerVariants}
                        >
                        {section.items.map((item, itemIndex) => (
                            <motion.li key={itemIndex} className="flex items-center gap-3" variants={listItemVariants}>
                                <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                                <span className="text-foreground/90">{item.name}</span>
                            </motion.li>
                        ))}
                        </motion.ul>
                    </CardContent>
                </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
