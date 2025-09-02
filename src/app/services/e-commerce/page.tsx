import ServicePage from '@/components/services/ServicePage';

export default function ECommerce() {
  return (
    <ServicePage
      title="E-Commerce Solutions"
      description="Launch your online store with our comprehensive e-commerce solutions. We build secure, scalable, and feature-rich e-commerce websites that drive sales."
      imageUrl="https://picsum.photos/1200/800?random=ecommerce"
      imageHint="online shopping"
      features={[
        'Custom E-commerce Website Development',
        'Shopping Cart Integration',
        'Payment Gateway Integration',
        'Product Catalog Management',
        'Order Management Systems',
        'Mobile Commerce',
      ]}
    />
  );
}
