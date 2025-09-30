'use client';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { useWhatsApp } from '@/hooks/use-whatsapp';
import { company } from '@/lib/constants';

const HowToGet = () => {
    const { openWhatsApp } = useWhatsApp();

    const handleCtaClick = () => {
        openWhatsApp('Olá! Gostaria de agendar uma visita na fábrica.');
    };

  return (
    <Section id="como-chegar">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Venha Conhecer Nossa Fábrica
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
           Nossa fábrica fica em Navegantes, Santa Catarina. Liga pra gente e agenda uma visita. Você vai poder conhecer nossa estrutura e ver os produtos de perto.
          </p>
           <div className='mt-6 text-lg text-muted-foreground space-y-1'>
            <p>📱 {company.phone}</p>
            <p>✉️ {company.email}</p>
           </div>
          <div className="mt-10">
            <Button size="lg" onClick={handleCtaClick}>
                Agendar Visita
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default HowToGet;
