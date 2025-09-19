import React from 'react';
import Link from 'next/link';
import { company, navLinks } from '@/lib/constants';
import Logo from '@/components/logo';
import { Container } from '@/components/ui/container';

const Footer = () => {
  return (
    <footer className="bg-secondary/70">
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm text-muted-foreground">
              Soluções B2B em panificação, confeitaria e food service para o seu negócio.
            </p>
            <p className="text-xs text-muted-foreground">
              Certificações: ANVISA | ISO 9001 | Safe Food
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:col-span-2">
            <div>
              <p className="font-semibold text-foreground">Navegação</p>
              <ul className="mt-4 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                 <li>
                  <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    Baixar Catálogo PDF
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-foreground">Legal</p>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    Política de Privacidade
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    Termos de Serviço
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-foreground">Contato</p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>{company.address}</li>
                <li>Email: {company.email}</li>
                <li>Telefone: {company.phone}</li>
                <li>WhatsApp: {company.phone}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. Todos os direitos reservados. CNPJ: {company.cnpj}
          </p>
           <p className="mt-2">Desde 2010 transformando negócios no food service.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;