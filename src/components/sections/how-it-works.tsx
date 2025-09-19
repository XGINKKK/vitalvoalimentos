import Link from 'next/link';
import { howItWorks } from '@/lib/constants';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Button } from '../ui/button';

const HowItWorks = () => {
  return (
    <Section id="como-funciona" className="bg-secondary/50">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Como Funciona
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Nosso processo é simples, rápido e desenhado para a sua conveniência.
          </p>
        </div>
        <div className="relative mt-16">
          <div className="absolute left-1/2 top-4 hidden h-full w-px -translate-x-1/2 bg-border md:block" />
          <div className="grid grid-cols-1 gap-y-16 md:grid-cols-3 md:gap-x-8">
            {howItWorks.map((step, index) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                <div className="absolute -top-12 flex h-24 w-24 items-center justify-center rounded-full border-8 border-secondary/50 bg-background md:static md:mb-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-foreground md:mt-0">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
         <div className="mt-20 text-center">
          <Button asChild size="lg">
            <Link href="#contato">Comece Agora</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
};

export default HowItWorks;
