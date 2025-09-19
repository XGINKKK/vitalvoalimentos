'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { useWhatsApp } from '@/hooks/use-whatsapp';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Gift, Plus } from 'lucide-react';
import Link from 'next/link';

const SpecialOffer = () => {
  const { openWhatsApp } = useWhatsApp();

  const handleWhatsAppClick = () => {
    openWhatsApp('Olá! Quero garantir meu desconto de 15% na primeira compra.');
  };
  
  return (
    <Section id="oferta-especial" className="bg-primary text-primary-foreground">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Gift className="mx-auto h-12 w-12 mb-4" />
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Oferta Especial para Novos Clientes
          </h2>
          <p className="mt-4 text-2xl font-semibold">
            PRIMEIRA COMPRA COM 15% DE DESCONTO
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center items-center gap-4 text-lg">
            <span>+ Frete Grátis acima de R$ 500</span>
            <Plus className="h-5 w-5 hidden sm:block" />
            <span>+ Brindes Exclusivos</span>
            <Plus className="h-5 w-5 hidden sm:block" />
            <span>+ 30 dias para pagamento</span>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-x-6">
            <Button size="lg" variant="secondary" onClick={handleWhatsAppClick}>
              Garantir Meu Desconto
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link href="#contato">Receber Proposta Personalizada</Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default SpecialOffer;