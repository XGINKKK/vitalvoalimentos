'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useWhatsApp } from '@/hooks/use-whatsapp';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { company } from '@/lib/constants';
import Image from 'next/image';

const Hero = () => {
  const { openWhatsApp } = useWhatsApp();
  const heroBg = PlaceHolderImages.find((p) => p.id === 'hero-background');
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const handleCtaClick = () => {
    openWhatsApp(`Olá, gostaria de comprar da Vitalvo.`);
  };

  return (
    <section ref={ref} id="inicio" className="relative h-screen w-full overflow-hidden">
      {heroBg && (
        <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
          <Image
            src={heroBg.imageUrl}
            alt={heroBg.description}
            fill
            priority
            className="object-cover"
            style={{
              filter: 'brightness(0.7)',
            }}
            data-ai-hint={heroBg.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </motion.div>
      )}

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4"
      >
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-headline text-6xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl hero-title">
              {company.name}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl italic tracking-wide text-white/90 md:text-3xl lg:text-4xl hero-tagline"
          >
            — O Sabor que Abraça —
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl lg:text-2xl"
          >
            Alimentos congelados direto da fábrica para o seu negócio
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pt-4"
          >
            <motion.button
              onClick={handleCtaClick}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-full bg-coral-500 px-10 py-4 text-lg font-semibold text-white shadow-2xl"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative z-10">Quero comprar da Vitalvo</span>
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="flex w-6 h-10 justify-center rounded-full border-2 border-white/50 pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-white/70" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
