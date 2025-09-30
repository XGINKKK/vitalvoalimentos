'use client';
import { motion } from 'framer-motion';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge, Cookie, UtensilsCrossed, Package, Building } from 'lucide-react';

const products = [
    { title: 'Produtos de Padaria', description: 'Linha completa de congelados prontos pra você', icon: <Cookie className="h-8 w-8" /> },
    { title: 'Produtos de Confeitaria', description: 'Doces secos e molhados pra revender ou usar no seu negócio', icon: <Badge className="h-8 w-8" /> },
    { title: 'Molhos Prontos', description: 'Molhos especiais desenvolvidos pra quem trabalha com comida', icon: <UtensilsCrossed className="h-8 w-8" /> },
    { title: 'Fracionamento', description: 'A gente fraciona e processa como você precisa', icon: <Package className="h-8 w-8" /> },
    { title: 'Linha pra Refeitórios', description: 'Produtos práticos pra alimentação coletiva', icon: <Building className="h-8 w-8" /> },
]

const OurProducts = () => {
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

  return (
    <Section id="produtos" className="bg-secondary/50">
      <Container>
        <motion.div 
            className="mx-auto max-w-2xl text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
            }}
        >
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            O que a gente oferece
          </h2>
        </motion.div>
        <motion.div
          className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {products.map((item) => (
            <motion.div key={item.title} variants={itemVariants}>
              <Card className="group flex h-full flex-col text-center transition-all duration-300 ease-in-out hover:-translate-y-2.5 hover:shadow-2xl">
                <CardHeader className="items-center">
                  <motion.div
                    className="mb-4 rounded-full bg-primary/10 p-3 text-primary transition-transform duration-300 ease-in-out group-hover:scale-110"
                  >
                    {item.icon}
                  </motion.div>
                  <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow px-6 pb-6">
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
};

export default OurProducts;
