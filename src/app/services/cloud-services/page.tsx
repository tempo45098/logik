import ServicePage from '@/components/services/ServicePage';

export default function CloudServices() {
  return (
    <ServicePage
      title="Cloud Services"
      description="Leverage the power of the cloud with our expert cloud services. We help you migrate, manage, and optimize your cloud infrastructure for performance and cost-effectiveness."
      imageUrl="https://picsum.photos/1200/800?random=cloud"
      imageHint="cloud computing"
      features={[
        'Cloud Migration (AWS, Azure, GCP)',
        'Cloud Infrastructure Management',
        'Serverless Architecture',
        'Cloud Security',
        'Cost Optimization',
        'Managed Cloud Services',
      ]}
    />
  );
}
