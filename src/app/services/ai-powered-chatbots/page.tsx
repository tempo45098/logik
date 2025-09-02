import ServicePage from '@/components/services/ServicePage';

export default function AIPoweredChatbots() {
  return (
    <ServicePage
      title="AI-Powered Chatbots"
      description="Engage your customers 24/7 with intelligent, AI-powered chatbots. We develop custom chatbots that can handle customer support, lead generation, and more."
      imageUrl="https://picsum.photos/1200/800?random=chatbot"
      imageHint="ai chatbot interface"
      features={[
        'Custom Chatbot Development',
        'Natural Language Processing (NLP)',
        'Integration with Messaging Platforms',
        'Lead Generation Bots',
        'Customer Support Automation',
        'Genkit & AI Integration',
      ]}
    />
  );
}
