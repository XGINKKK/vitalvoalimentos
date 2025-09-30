'use client';
import { motion } from 'framer-motion';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';

const About = () => {
  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    },
  };

  return (
    <Section id="sobre">
      <Container>
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={variants}
        >
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Quem é a Vitalvo
          </h2>
          <motion.p 
            className="mt-6 text-lg leading-8 text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Somos uma fábrica de alimentos congelados aqui em Navegantes, Santa Catarina.
            Nosso negócio é ajudar você a trabalhar melhor: fornecemos produtos prontos e de qualidade para padarias, supermercados, buffets, eventos, confeitarias e refeitórios da região.
          </motion.p>
          <motion.p 
            className="mt-4 text-lg leading-8 text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            Tudo o que fazemos tem um objetivo: trazer praticidade pro seu dia a dia sem abrir mão do sabor e da qualidade.
          </motion.p>
        </motion.div>
      </Container>
    </Section>
  );
};

export default About;
