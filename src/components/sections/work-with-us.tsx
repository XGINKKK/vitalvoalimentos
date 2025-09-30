'use client';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { useWhatsApp } from '@/hooks/use-whatsapp';

const WorkWithUs = () => {
    const { openWhatsApp } = useWhatsApp();

    const handleCtaClick = () => {
        openWhatsApp('Olá! Gostaria de ser cliente da Vitalvo.');
    };

  return (
    <Section id="seja-cliente" className="bg-primary/5">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Quer Comprar da Vitalvo?
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
           Se você tem um negócio de alimentação e busca produtos de qualidade com preço de fábrica, vamos conversar.
           A Vitalvo quer crescer junto com você. Seja nosso parceiro!
          </p>
          <div className="mt-10">
            <Button size="lg" onClick={handleCtaClick}>
                Quero ser cliente
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default WorkWithUs;
