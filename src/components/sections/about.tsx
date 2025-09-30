'use client';
import { motion } from 'framer-motion';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';

const About = () => {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <Section id="sobre">
      <Container>
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={variants}
        >
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Quem é a Vitalvo
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Somos uma fábrica de alimentos congelados aqui em Navegantes, Santa Catarina.
            Nosso negócio é ajudar você a trabalhar melhor: fornecemos produtos prontos e de qualidade para padarias, supermercados, buffets, eventos, confeitarias e refeitórios da região.
          </p>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Tudo o que fazemos tem um objetivo: trazer praticidade pro seu dia a dia sem abrir mão do sabor e da qualidade.
          </p>
        </motion.div>
      </Container>
    </Section>
  );
};

export default About;
