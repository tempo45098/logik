import ServicePage from '@/components/services/ServicePage';

export default function WebDesigning() {
  return (
    <ServicePage
      title="Web Designing"
      description="We create stunning, user-friendly websites that are tailored to your brand and business goals. Our design process focuses on creating a seamless user experience that is both beautiful and functional."
      imageUrl="https://picsum.photos/1200/800?random=web-design"
      imageHint="web design"
      features={[
        'Custom Website Design',
        'UI/UX Design',
        'Responsive Design',
        'Logo & Brand Identity',
        'Wireframing & Prototyping',
        'Website Redesign',
      ]}
    />
  );
}
