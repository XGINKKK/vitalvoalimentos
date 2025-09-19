'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { productLines } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Check } from 'lucide-react';

const ProductLines = () => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']);

  return (
    <Section id="linhas" ref={targetRef} className="relative h-[300vh] bg-secondary/50">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <Container>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Nossas Linhas de Produtos
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Um portfólio completo para suprir todas as necessidades da sua operação profissional.
            </p>
          </div>
        </Container>
        <motion.div style={{ x }} className="flex gap-8">
          {productLines.map((line) => (
            <Card
              key={line.title}
              className="flex w-[450px] min-w-[450px] flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 hover:ring-2 hover:ring-primary/50"
            >
              <CardHeader>
                <CardTitle className="font-headline">{line.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2">
                  {line.items.map((item) => (
                    <li key={item} className="flex items-start">
                      <Check className="mr-2 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>
    </Section>
  );
};

export default ProductLines;
