'use client';
import { motion } from 'framer-motion';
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
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.3
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5,
                ease: 'easeOut',
            },
        },
    };

  return (
    <Section id="clientes">
      <Container>
        <motion.div 
            className="mx-auto max-w-3xl text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
            }}
        >
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Pra quem a gente vende
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Se você tem um desses negócios, a Vitalvo é pra você:
          </p>
          <motion.div 
            className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 text-left sm:grid-cols-2 lg:max-w-xl lg:mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
          >
             {clients.map((client) => (
                 <motion.div key={client} className="flex items-center gap-3" variants={itemVariants}>
                    <Check className="h-6 w-6 flex-shrink-0 text-primary" />
                    <p className="text-lg text-muted-foreground">{client}</p>
                 </motion.div>
             ))}
          </motion.div>
           <p className="mt-8 text-lg leading-8 text-muted-foreground">
            A gente entrega produto de qualidade, pronto pra você revender ou usar no dia a dia do seu estabelecimento.
          </p>
        </motion.div>
      </Container>
    </Section>
  );
};

export default OurClients;
