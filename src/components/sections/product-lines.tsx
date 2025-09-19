'use client';

import React from 'react';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { productLines } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Check } from 'lucide-react';
import { Button } from '../ui/button';

const ProductLines = () => {
  return (
    <Section id="linhas" className="bg-secondary/50">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Portfólio Premium - Marcas Líderes do Mercado
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Um portfólio completo com mais de 2.000 produtos para suprir todas as necessidades da sua operação profissional.
          </p>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="mx-auto mt-16 max-w-6xl"
        >
          <CarouselContent className="-ml-4">
            {productLines.map((line) => (
              <CarouselItem key={line.title} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="flex h-full flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 hover:ring-2 hover:ring-primary/50">
                    <CardHeader>
                      <CardTitle className="font-headline text-xl">{line.title}</CardTitle>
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
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
        <div className="mt-16 text-center">
            <Button asChild size="lg">
                <Link href="#contato">Ver Catálogo Completo</Link>
            </Button>
        </div>
      </Container>
    </Section>
  );
};

export default ProductLines;
