import ServicePage from '@/components/services/ServicePage';

export default function AppDevelopment() {
  return (
    <ServicePage
      title="App Development"
      description="From concept to launch, we build intuitive and engaging mobile applications for iOS and Android. Our apps are designed to deliver a seamless user experience."
      imageUrl="https://picsum.photos/1200/800?random=mobile-app"
      imageHint="mobile app interface"
      features={[
        'iOS App Development (Swift)',
        'Android App Development (Kotlin)',
        'Cross-Platform Development (React Native, Flutter)',
        'App UI/UX Design',
        'Backend for Mobile Apps',
        'App Store Submission & Maintenance',
      ]}
    />
  );
}
