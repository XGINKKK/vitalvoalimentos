import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge, CheckCircle, Cookie, UtensilsCrossed, Package, Building } from 'lucide-react';

const products = [
    { title: 'Produtos de Padaria', description: 'Linha completa de congelados prontos pra você', icon: <Cookie className="h-8 w-8" /> },
    { title: 'Produtos de Confeitaria', description: 'Doces secos e molhados pra revender ou usar no seu negócio', icon: <Badge className="h-8 w-8" /> },
    { title: 'Molhos Prontos', description: 'Molhos especiais desenvolvidos pra quem trabalha com comida', icon: <UtensilsCrossed className="h-8 w-8" /> },
    { title: 'Fracionamento', description: 'A gente fraciona e processa como você precisa', icon: <Package className="h-8 w-8" /> },
    { title: 'Linha pra Refeitórios', description: 'Produtos práticos pra alimentação coletiva', icon: <Building className="h-8 w-8" /> },
]

const OurProducts = () => {
  return (
    <Section id="produtos" className="bg-secondary/50">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            O que a gente oferece
          </h2>
        </div>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => (
            <Card key={item.title} className="group flex flex-col text-center transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl hover:ring-2 hover:ring-primary/50">
              <CardHeader className="items-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary">
                  {item.icon}
                </div>
                <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow px-6 pb-6">
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default OurProducts;
