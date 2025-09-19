'use client';
import { useRef, useEffect } from 'react';
import Lenis from 'lenis';
import { useScroll, useTransform, motion } from 'framer-motion';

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

const sections = [
  { Component: Hero, id: 'hero' },
  { Component: WhoWeServe, id: 'who-we-serve' },
  { Component: ProductLines, id: 'product-lines' },
  { Component: ProcessingService, id: 'processing-service' },
  { Component: Differentials, id: 'differentials' },
  { Component: HowItWorks, id: 'how-it-works' },
  { Component: SocialProof, id: 'social-proof' },
];

const ContactSection = () => (
  <Section id="contato" className="bg-secondary/50 w-screen h-screen flex flex-col justify-center">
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
);

const FinalCtaSection = () => (
    <div className="w-screen h-screen flex flex-col justify-center">
        <FinalCTA/>
    </div>
);


export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -100 * (sections.length - 1) + '%']);

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <div ref={container} className="relative h-[800vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex">
          {sections.map(({ Component, id }) => (
            <div key={id} className="h-screen w-screen flex items-center justify-center">
              <Component />
            </div>
          ))}
        </motion.div>
      </div>
       <div className='absolute bottom-0 w-full'>
         <ContactSection />
         <FinalCtaSection />
      </div>
    </div>
  );
}
