'use client';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import ScrollReveal from '../animations/ScrollReveal';

const About = () => {
  return (
    <Section id="quem-somos">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Quem é a Vitalvo
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Somos uma fábrica de alimentos congelados aqui em Navegantes, Santa Catarina. Nosso negócio é ajudar você a trabalhar melhor: fornecemos produtos prontos e de qualidade para padarias, supermercados, buffets, eventos, confeitarias e refeitórios da região.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Tudo o que fazemos tem um objetivo: trazer praticidade pro seu dia a dia sem abrir mão do sabor e da qualidade.
            </p>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
};

export default About;
