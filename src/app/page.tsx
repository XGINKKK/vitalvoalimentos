'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';

import ContactForm from '@/components/contact-form';
import Differentials from '@/components/sections/differentials';
import FinalCTA from '@/components/sections/final-cta';
import Hero from '@/components/sections/hero';
import HowItWorks from '@/components/sections/how-it-works';
import ProductLines from '@/components/sections/product-lines';
import ProcessingService from '@/components/sections/processing-service';
import SocialProof from '@/components/sections/social-proof';
import WhoWeServe from '@/components/sections/who-we-serve';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <>
      <Hero />
      <WhoWeServe />
      <ProductLines />
      <ProcessingService />
      <Differentials />
      <HowItWorks />
      <SocialProof />
      <Section id="contato" className="bg-secondary/50">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Solicite um Orçamento
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Preencha o formulário e nossa equipe comercial entrará em contato o
              mais breve possível.
            </p>
          </div>
          <ContactForm />
        </Container>
      </Section>
      <FinalCTA />
    </>
  );
}
