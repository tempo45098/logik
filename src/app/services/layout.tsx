import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Fragment } from 'react';

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Fragment>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </Fragment>
  );
}
