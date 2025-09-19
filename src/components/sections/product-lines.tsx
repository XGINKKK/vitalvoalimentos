import { productLines } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Check } from 'lucide-react';

const ProductLines = () => {
  return (
    <Section id="linhas" className="bg-secondary/50">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Nossas Linhas de Produtos
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Um portfólio completo para suprir todas as necessidades da sua operação profissional.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {productLines.map((line) => (
            <Card key={line.title} className="flex flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 hover:ring-2 hover:ring-primary/50">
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
        </div>
      </Container>
    </Section>
  );
};

export default ProductLines;
