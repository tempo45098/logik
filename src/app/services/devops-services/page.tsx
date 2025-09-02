import ServicePage from '@/components/services/ServicePage';

export default function DevOpsServices() {
  return (
    <ServicePage
      title="DevOps Services"
      description="Streamline your development and operations with our DevOps services. We implement CI/CD pipelines, automation, and best practices to accelerate your software delivery."
      imageUrl="https://picsum.photos/1200/800?random=devops"
      imageHint="devops pipeline"
      features={[
        'CI/CD Pipeline Implementation',
        'Infrastructure as Code (IaC)',
        'Automated Testing',
        'Containerization (Docker, Kubernetes)',
        'Monitoring & Logging',
        'DevOps Consulting',
      ]}
    />
  );
}
