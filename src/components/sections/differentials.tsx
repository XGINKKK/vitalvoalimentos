import Link from 'next/link';
import { differentials } from '@/lib/constants';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Button } from '../ui/button';

const Differentials = () => {
  return (
    <Section id="diferenciais">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Nossos Diferenciais
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Entenda por que a Vitalvo Alimentos é a parceira ideal para o seu negócio.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-lg gap-x-8 gap-y-10 sm:max-w-none sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map((item) => (
            <div key={item.title} className="group flex flex-col items-center rounded-lg p-6 text-center transition-shadow duration-300 ease-in-out hover:shadow-xl sm:items-start sm:text-left">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform duration-300 ease-in-out group-hover:scale-110">
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold leading-7 text-foreground">{item.title}</h3>
                <p className="mt-1 text-base leading-7 text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button asChild size="lg">
            <Link href="#contato">Quero ser um Parceiro</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
};

export default Differentials;
