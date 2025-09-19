import { whoWeServe } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';

const WhoWeServe = () => {
  return (
    <Section id="quem-atendemos">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Para quem vendemos
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Atendemos uma variedade de negócios no setor de alimentos, oferecendo produtos e soluções sob medida.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {whoWeServe.map((item) => (
            <Card key={item.title} className="group text-center transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl hover:ring-2 hover:ring-primary/50">
              <CardHeader className="items-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default WhoWeServe;
