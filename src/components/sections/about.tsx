import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl font-extrabold text-primary font-headline tracking-tight sm:text-5xl">About LogikSutra AI</h2>
            <div className="mt-6 space-y-4 text-lg text-foreground/80">
              <p>
                At LogikSutra AI, we believe that the most powerful solutions emerge from the intersection of deep logic and timeless wisdom. Our name itself reflects our philosophy: 'Logik' for the structured, analytical approach we take, and 'Sutra' for the guiding principles that weave our innovations together.
              </p>
              <p>
                Founded by a team of passionate technologists, we are on a mission to drive innovation by creating impactful digital solutions. We see every project as a partnership and an opportunity to push the boundaries of what's possible in the AI era.
              </p>
              <p>
                Our vision extends beyond just building products. We are building a community of innovators, thinkers, and creators dedicated to shaping the future of technology. We are always looking to welcome new members to our team who share our passion for collaboration and discovery.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://picsum.photos/800/600?random=4"
                alt="LogikSutra AI Team Collaboration"
                width={800}
                height={600}
                data-ai-hint="team meeting"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
