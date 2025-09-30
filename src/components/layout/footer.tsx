import React from 'react';
import Link from 'next/link';
import { company, navLinks } from '@/lib/constants';
import Logo from '@/components/logo';
import { Container } from '@/components/ui/container';
import { Facebook, Instagram, Phone } from 'lucide-react';
import { Button } from '../ui/button';
import { useWhatsApp } from '@/hooks/use-whatsapp';

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-5 w-5"
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.521.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
  </svg>
);


const Footer = () => {
  const { openWhatsApp } = useWhatsApp();
  const socialLinks = [
    { name: 'WhatsApp', icon: <WhatsAppIcon />, href: `https://wa.me/${company.whatsappNumber}` },
    { name: 'Instagram', icon: <Instagram size={20} />, href: '#' },
    { name: 'Facebook', icon: <Facebook size={20} />, href: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Logo e Descrição */}
          <div className="space-y-4">
            <Logo className="text-white" />
            <p className="max-w-xs text-sm text-gray-400">
              Fábrica de Alimentos Congelados. Qualidade e praticidade direto para o seu negócio em Navegantes - SC.
            </p>
          </div>

          {/* Col 2: Links Rápidos */}
          <div>
            <p className="font-semibold text-white">Links Rápidos</p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-coral-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contato */}
          <div>
            <p className="font-semibold text-white">Fale com a gente</p>
            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              <li className='flex items-center gap-2'>
                <Phone size={16} />
                <span>{company.phone}</span>
              </li>
               <li className='break-all'>
                <a href={`mailto:${company.email}`} className="transition-colors hover:text-coral-500">{company.email}</a>
               </li>
              <li>{company.address}</li>
            </ul>
          </div>

           {/* Col 4: Redes Sociais */}
           <div>
            <p className="font-semibold text-white">Siga-nos</p>
            <div className="mt-4 flex items-center space-x-4">
               {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-gray-400 transition-transform hover:text-coral-500 hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. Todos os direitos reservados. CNPJ: {company.cnpj}
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
