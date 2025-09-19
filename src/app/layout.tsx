import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { company, seo } from '@/lib/constants';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import WhatsAppFloatingButton from '@/components/whatsapp-floating-button';
import { GoogleTagManager } from '@/components/gtm';

const font = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.url,
    siteName: company.name,
    images: [
      {
        url: 'https://picsum.photos/seed/vitalvo-og/1200/630', // Placeholder OG image
        width: 1200,
        height: 630,
        alt: 'Vitalvo Alimentos',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    images: ['https://picsum.photos/seed/vitalvo-og/1200/630'], // Placeholder Twitter image
  },
  metadataBase: new URL(seo.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: seo.url,
    logo: `${seo.url}/logo.svg`, // Assuming logo is available at this path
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
    <html lang="pt-BR" className={cn(font.variable)}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <GoogleTagManager />
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
