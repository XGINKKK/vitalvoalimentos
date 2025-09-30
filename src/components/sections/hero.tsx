'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useWhatsApp } from '@/hooks/use-whatsapp';
import { hero } from '@/lib/constants';
import { Container } from '@/components/ui/container';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero = () => {
  const { openWhatsApp } = useWhatsApp();
  const heroBg = PlaceHolderImages.find(p => p.id === 'hero-background');

  const { scrollYProgress } = useScroll({
    target: React.useRef(null),
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const handleCtaClick = () => {
    openWhatsApp('Olá! Quero comprar da Vitalvo.');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="inicio" className="relative h-[500px] w-full overflow-hidden">
      <div className="absolute inset-0">
        {heroBg && (
          <motion.div style={{ y }} className="relative h-full w-full">
            <Image
              src={heroBg.imageUrl}
              alt={heroBg.description}
              data-ai-hint={heroBg.imageHint}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        )}
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <Container className="relative z-10 flex h-full items-center justify-center text-center">
        <motion.div
          className="max-w-4xl mx-auto text-white"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
            variants={itemVariants}
          >
            {hero.title}
          </motion.h1>
          <motion.p
            className="mt-2 text-2xl sm:text-3xl font-medium"
            variants={itemVariants}
          >
            {hero.headline}
          </motion.p>
          <motion.p
            className="mt-6 text-lg leading-8 text-gray-200 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            {hero.subtitle}
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-x-6"
            variants={itemVariants}
          >
            <Button
              asChild
              size="lg"
              variant={'default'}
              className="transition-transform duration-300 ease-out"
            >
              <motion.button
                onClick={handleCtaClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                Quero comprar da Vitalvo
              </motion.button>
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;
