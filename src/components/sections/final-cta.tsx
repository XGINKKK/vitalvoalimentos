'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useWhatsApp } from '@/hooks/use-whatsapp';
import { finalCTA } from '@/lib/constants';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { ArrowRight } from 'lucide-react';

const FinalCTA = () => {
  const { openWhatsApp } = useWhatsApp();

  const handleCtaClick = (type: 'whatsapp' | 'form') => {
    if (type === 'whatsapp') {
      openWhatsApp('Olá! Gostaria de otimizar meu abastecimento com a Vitalvo.');
    }
  };

  return (
    <Section id="final-cta" className="bg-primary/5">
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl bg-primary px-6 py-16 text-center shadow-xl sm:px-16 sm:py-24">
          <div className="absolute -z-10 h-full w-full bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <h2 className="font-headline mx-auto max-w-2xl text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            {finalCTA.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-foreground/80">
            {finalCTA.subtitle}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            {finalCTA.buttons.map((cta) =>
              cta.type === 'whatsapp' ? (
                <Button
                  key={cta.label}
                  size="lg"
                  variant="secondary"
                  onClick={() => handleCtaClick(cta.type)}
                >
                  {cta.label}
                </Button>
              ) : (
                <Button key={cta.label} size="lg" variant="ghost" asChild className="text-primary-foreground hover:bg-primary-foreground/10">
                  <Link href={cta.href}>
                    {cta.label} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default FinalCTA;
