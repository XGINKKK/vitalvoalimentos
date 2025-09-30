'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

import { navLinks } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useWhatsApp } from '@/hooks/use-whatsapp';
import Logo from '@/components/logo';
import { Container } from '../ui/container';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openWhatsApp } = useWhatsApp();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCtaClick = () => {
    openWhatsApp('Olá! Gostaria de falar com um especialista da Vitalvo Alimentos.');
  };
  
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);
     if (href.startsWith('#')) {
       e.preventDefault();
       const targetElement = document.getElementById(href.substring(1));
        if (targetElement) {
             targetElement.scrollIntoView({ behavior: 'smooth' });
        }
     }
  };


  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'bg-background/95 shadow-md backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link href="/" onClick={(e) => handleLinkClick(e, '/')}>
            <Logo className={cn(scrolled ? 'text-foreground' : 'text-white')} />
            <span className="sr-only">Vitalvo Alimentos - Início</span>
          </Link>

          <nav className="hidden md:flex md:items-center md:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  scrolled ? 'text-foreground/80' : 'text-white/90 hover:text-white'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button onClick={handleCtaClick} variant={scrolled ? 'default' : 'secondary'}>
                <Phone className="mr-2 h-4 w-4" /> Fale no WhatsApp
              </Button>
            </motion.div>
          </div>

          <div className="flex items-center md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Abrir menu"
              className={cn(!scrolled && 'text-white hover:bg-white/10 hover:text-white')}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute w-full border-t bg-background shadow-lg md:hidden">
          <Container>
            <nav className="flex flex-col gap-4 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-secondary"
                >
                  {link.label}
                </Link>
              ))}
              <Button onClick={() => { setIsOpen(false); handleCtaClick(); }} className="w-full">
                <Phone className="mr-2 h-4 w-4" /> Fale no WhatsApp
              </Button>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
};

export default Header;
