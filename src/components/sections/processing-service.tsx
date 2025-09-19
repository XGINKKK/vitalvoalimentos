import { processingService } from '@/lib/constants';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';

const ProcessingService = () => {
  return (
    <Section id="servico" className="bg-primary/5 text-foreground">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="outline" className="mb-4 border-primary text-primary">Serviço Exclusivo B2B</Badge>
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            {processingService.title}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-2">
            {processingService.bullets.map((bullet, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 flex-shrink-0 text-primary" />
                <p className="text-lg text-muted-foreground">{bullet}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg">
                <Link href="#contato">Saber Mais Sobre Fracionamento</Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default ProcessingService;
