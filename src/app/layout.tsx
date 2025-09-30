'use client';
import type { Metadata } from 'next';
import { Poppins, Playfair_Display } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { company, seo } from '@/lib/constants';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import WhatsAppFloatingButton from '@/components/whatsapp-floating-button';
import { GoogleTagManager } from '@/components/gtm';
import { useEffect } from 'react';
import Lenis from 'lenis';
import ScrollProgress from '@/components/layout/scroll-progress';
import BackToTopButton from '@/components/back-to-top';

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '600', '700'],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  style: 'italic',
  weight: '400',
});

// Remove metadata export to avoid conflict with client component
// export const metadata: Metadata = { ... };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: seo.url,
    logo: `${seo.url}/logo.svg`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Navegantes',
      addressRegion: 'SC',
      addressCountry: 'BR',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: company.phone,
      contactType: 'Sales',
      email: company.email,
    },
  };

  return (
    <html lang="pt-BR" className={cn(poppins.variable, playfair.variable)}>
      <head>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={seo.url} />
        <meta property="og:site_name" content={company.name} />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://picsum.photos/seed/vitalvo-og/1200/630" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content="https://picsum.photos/seed/vitalvo-og/1200/630" />
        <link rel="canonical" href={seo.url} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <GoogleTagManager />
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster />
        <WhatsAppFloatingButton />
        <BackToTopButton />
      </body>
    </html>
  );
}
