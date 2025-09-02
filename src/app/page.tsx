import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import WhyChooseUs from '@/components/sections/why-choose-us';
import OurProcess from '@/components/sections/our-process';
import Contact from '@/components/sections/contact';
import { Fragment } from 'react';

export default function Home() {
  return (
    <Fragment>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Hero />
          <Services />
          <WhyChooseUs />
          <OurProcess />
          <Contact />
        </main>
        <Footer />
      </div>
    </Fragment>
  );
}
