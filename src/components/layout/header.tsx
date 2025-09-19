'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';

import { navLinks } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useWhatsApp } from '@/hooks/use-whatsapp';
import Logo from '@/components/logo';
import { Container } from '../ui/container';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openWhatsApp } = useWhatsApp();

  useEffect(() => {
    const handleScroll = () => {
      // For horizontal scroll, we can't just check window.scrollY > 10
      // We'll make it always "scrolled" for the background effect.
      setIsScrolled(true);
    };

    // A small delay to allow the page to render before applying the scrolled effect.
    const timer = setTimeout(() => handleScroll(), 100);
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    }
  }, []);


  const handleCtaClick = () => {
    openWhatsApp('Olá! Gostaria de falar com um especialista da Vitalvo Alimentos.');
  };
  
  const handleLinkClick = () => {
    setIsOpen(false);
  };
  
  // Disable header links for horizontal scroll
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
     if (href.startsWith('#')) {
       e.preventDefault();
       // We can add logic here later to scroll to the correct horizontal section
       const targetElement = document.getElementById(href.substring(1));
        if (targetElement) {
            // This is a simplified scroll, we will improve this
             targetElement.scrollIntoView({ behavior: 'smooth' });
        }
       handleLinkClick();
     }
  };


  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'bg-background/95 shadow-md backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link href="/" onClick={handleLinkClick}>
            <Logo />
            <span className="sr-only">Vitalvo Alimentos - Início</span>
          </Link>

          <nav className="hidden md:flex md:items-center md:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <Button onClick={handleCtaClick}>
              <Phone className="mr-2 h-4 w-4" /> Fale no WhatsApp
            </Button>
          </div>

          <div className="flex items-center md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Abrir menu"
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
                  onClick={(e) => { handleLinkClick(); handleNavClick(e, link.href);}}
                  className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-secondary"
                >
                  {link.label}
                </Link>
              ))}
              <Button onClick={() => { handleLinkClick(); handleCtaClick(); }} className="w-full">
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
