'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ContactForm from '@/components/contact-form';
import Hero from '@/components/sections/hero';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import About from '@/components/sections/about';
import OurProducts from '@/components/sections/our-products';
import OurClients from '@/components/sections/our-clients';
import WorkWithUs from '@/components/sections/work-with-us';
import HowToGet from '@/components/sections/how-to-get';
import Logo from '@/components/logo';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                ease: 'easeOut',
                repeat: Infinity,
                repeatType: 'mirror',
              }}
            >
              <Logo className="text-primary text-2xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isLoading && (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
          >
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
