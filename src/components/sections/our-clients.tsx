import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Check } from 'lucide-react';

const clients = [
    'Padaria',
    'Supermercado',
    'Buffet ou empresa de eventos',
    'Confeitaria',
    'Refeitório de empresa'
]

const OurClients = () => {
  return (
    <Section id="clientes">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Pra quem a gente vende
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Se você tem um desses negócios, a Vitalvo é pra você:
          </p>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 text-left sm:grid-cols-2 lg:max-w-xl lg:mx-auto">
             {clients.map((client) => (
                 <div key={client} className="flex items-center gap-3">
                    <Check className="h-6 w-6 flex-shrink-0 text-primary" />
                    <p className="text-lg text-muted-foreground">{client}</p>
                 </div>
             ))}
          </div>
           <p className="mt-8 text-lg leading-8 text-muted-foreground">
            A gente entrega produto de qualidade, pronto pra você revender ou usar no dia a dia do seu estabelecimento.
          </p>
        </div>
      </Container>
    </Section>
  );
};

export default OurClients;
