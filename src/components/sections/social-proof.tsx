import { socialProof } from '@/lib/constants';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';

const SocialProof = () => {
  if (socialProof.logos.length === 0 && socialProof.testimonials.length === 0) {
    return null;
  }

  return (
    <Section id="clientes">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            {socialProof.title}
          </h2>
        </div>
        {socialProof.logos.length > 0 && (
          <div className="mx-auto mt-16 flow-root">
            <div className="-mt-4 -ml-8 flex flex-wrap justify-center lg:-ml-4">
              {socialProof.logos.map((logo) => (
                <div key={logo.alt} className="mt-4 ml-8 flex flex-shrink-0 flex-grow justify-center lg:ml-4 lg:flex-grow-0">
                  <img className="h-12" src={logo.src} alt={logo.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        )}
        {/* Testimonials would be rendered here */}
      </Container>
    </Section>
  );
};

export default SocialProof;
