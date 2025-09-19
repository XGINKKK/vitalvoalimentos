import { socialProof } from '@/lib/constants';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Star } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';

const SocialProof = () => {
  if (socialProof.logos.length === 0 && socialProof.testimonials.length === 0) {
    return null;
  }

  return (
    <Section id="clientes">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            {socialProof.title}
          </h2>
        </div>
        
        {socialProof.testimonials.length > 0 && (
          <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-1">
            {socialProof.testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                  </div>
                  <blockquote className="text-lg italic text-foreground">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="mt-6 flex items-center gap-4">
                    <Avatar>
                       <AvatarImage src={`https://i.pravatar.cc/150?u=${testimonial.name}`} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {socialProof.logos.length > 0 && (
          <div className="mx-auto mt-16 flow-root">
            <div className="-mt-4 -ml-8 flex flex-wrap justify-center lg:-ml-4">
              {socialProof.logos.map((logo) => (
                <div key={logo.alt} className="mt-4 ml-8 flex flex-shrink-0 flex-grow justify-center lg:ml-4 lg:flex-grow-0">
                  <img className="h-12" src={logo.src} alt={logo.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="mt-16 text-center">
            <Button asChild size="lg">
                <Link href="#contato">Seja Nosso Próximo Caso de Sucesso</Link>
            </Button>
        </div>
      </Container>
    </Section>
  );
};

export default SocialProof;
