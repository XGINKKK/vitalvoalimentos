'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useWhatsApp } from '@/hooks/use-whatsapp';
import { hero } from '@/lib/constants';
import { Container } from '@/components/ui/container';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero = () => {
  const { openWhatsApp } = useWhatsApp();
  const heroBg = PlaceHolderImages.find(p => p.id === 'hero-background');

  const handleCtaClick = (type: 'whatsapp' | 'form') => {
    if (type === 'whatsapp') {
      openWhatsApp('Olá! Gostaria de um orçamento para meu negócio.');
    }
  };

  return (
    <section id="inicio" className="relative h-[80vh] min-h-[500px] w-full overflow-hidden">
      {heroBg && (
        <Image
          src={heroBg.imageUrl}
          alt={heroBg.description}
          data-ai-hint={heroBg.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full items-center pb-16 md:pb-24">
        <Container>
          <div className="max-w-3xl text-white">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              {hero.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-200">
              {hero.subtitle}
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              {hero.ctas.map((cta) =>
                cta.type === 'whatsapp' ? (
                  <Button
                    key={cta.label}
                    size="lg"
                    onClick={() => handleCtaClick(cta.type)}
                  >
                    {cta.label}
                  </Button>
                ) : (
                  <Button key={cta.label} size="lg" variant="secondary" asChild>
                    <Link href={cta.href}>{cta.label}</Link>
                  </Button>
                )
              )}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default Hero;
