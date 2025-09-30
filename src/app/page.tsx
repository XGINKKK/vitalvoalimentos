'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';

import ContactForm from '@/components/contact-form';
import Hero from '@/components/sections/hero';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import About from '@/components/sections/about';
import OurProducts from '@/components/sections/our-products';
import OurClients from '@/components/sections/our-clients';
import WorkWithUs from '@/components/sections/work-with-us';
import HowToGet from '@/components/sections/how-to-get';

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
      <About />
      <OurProducts />
      <OurClients />
      <HowToGet />
      <WorkWithUs />
      <Section id="contato" className="bg-secondary/50">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Vamos Conversar?
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Quer receber a visita do nosso vendedor? Preencha o formulário e entraremos em contato.
            </p>
          </div>
          <ContactForm />
        </Container>
      </Section>
    </>
  );
}
