import ServicePage from '@/components/services/ServicePage';

export default function CustomAIDevelopment() {
  return (
    <ServicePage
      title="Custom AI Development"
      description="Unlock the potential of Artificial Intelligence with our custom AI development services. We build tailored AI solutions that solve your unique business challenges."
      imageUrl="https://picsum.photos/1200/800?random=ai"
      imageHint="artificial intelligence brain"
      features={[
        'Machine Learning Models',
        'Deep Learning Solutions',
        'Computer Vision',
        'Predictive Analytics',
        'AI Strategy & Consulting',
        'Custom Genkit-powered flows',
      ]}
    />
  );
}
