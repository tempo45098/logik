import ServicePage from '@/components/services/ServicePage';

export default function WebDevelopment() {
  return (
    <ServicePage
      title="Web Development"
      description="Our web development team builds robust, scalable, and high-performance websites. We use the latest technologies to create custom solutions that meet your specific needs."
      imageUrl="https://picsum.photos/1200/800?random=web-development"
      imageHint="web development code"
      features={[
        'Frontend Development (React, Next.js)',
        'Backend Development (Node.js)',
        'Full-Stack Development',
        'Custom Web Applications',
        'API Integration',
        'Database Design & Development',
      ]}
    />
  );
}
