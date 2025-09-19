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

  const handleCtaClick = (type: 'whatsapp' | 'form', href: string) => {
    if (type === 'whatsapp') {
      openWhatsApp('Olá! Gostaria de falar com um consultor da Vitalvo Alimentos.');
    } else {
      const targetElement = document.getElementById(href.substring(1));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="inicio" className="relative h-[600px] w-full overflow-hidden flex items-center justify-center text-center">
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
      <div className="absolute inset-0 bg-black/60" />
      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-white">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-200">
            {hero.subtitle}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-x-6">
            {hero.ctas.map((cta) => (
              <Button
                key={cta.label}
                size="lg"
                onClick={() => handleCtaClick(cta.type, cta.href)}
                variant={cta.type === 'form' ? 'default' : 'secondary'}
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;