import Link from 'next/link';
import { whoWeServe } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Check } from 'lucide-react';
import { Button } from '../ui/button';

const WhoWeServe = () => {
  return (
    <Section id="quem-atendemos">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Atendemos seu Segmento com Expertise
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Soluções personalizadas para cada tipo de negócio no setor de alimentos.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whoWeServe.map((item) => (
            <Card key={item.title} className="group flex flex-col text-center transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl hover:ring-2 hover:ring-primary/50">
              <CardHeader className="items-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow px-6 pb-6">
                <ul className="space-y-2 text-left">
                  {item.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="mr-2 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button asChild size="lg">
            <Link href="#contato">Solicite um Orçamento</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
};

export default WhoWeServe;
