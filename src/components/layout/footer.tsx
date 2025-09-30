import React from 'react';
import Link from 'next/link';
import { company, navLinks } from '@/lib/constants';
import Logo from '@/components/logo';
import { Container } from '@/components/ui/container';
import { Facebook, Instagram, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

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
  const socialLinks = [
    { name: 'WhatsApp', icon: <WhatsAppIcon />, href: `https://wa.me/${company.whatsappNumber}`, colorClass: 'hover:text-green-500' },
    { name: 'Instagram', icon: <Instagram size={20} />, href: '#', colorClass: 'hover:text-pink-500' },
    { name: 'Facebook', icon: <Facebook size={20} />, href: '#', colorClass: 'hover:text-blue-600' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo className="text-white" />
            <p className="max-w-xs text-sm text-gray-400">
              Fábrica de Alimentos Congelados. Qualidade e praticidade direto para o seu negócio em Navegantes - SC.
            </p>
          </div>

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

          <div>
            <p className="font-semibold text-white">Fale com a gente</p>
            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              <li className='flex items-center gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                <span>{company.phone}</span>
              </li>
               <li className='break-all'>
                <a href={`mailto:${company.email}`} className="transition-colors hover:text-coral-500">{company.email}</a>
               </li>
              <li>{company.address}</li>
            </ul>
          </div>

           <div>
            <p className="font-semibold text-white">Siga-nos</p>
            <div className="mt-4 flex items-center space-x-4">
               {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-gray-400 transition-colors ${social.colorClass}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p className='flex items-center justify-center gap-1.5'>
            Feito com 
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            >
              <Heart size={14} className="text-coral-500 fill-current" />
            </motion.span>
            pela Vitalvo Alimentos.
          </p>
          <p className="mt-1">
            &copy; {new Date().getFullYear()} {company.name}. Todos os direitos reservados. CNPJ: {company.cnpj}
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;