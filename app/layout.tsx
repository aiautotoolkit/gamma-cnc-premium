import type { Metadata } from 'next';
import { ClientSystems } from '@/components/animation/ClientSystems';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { company } from '@/data/company';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.gammacnc.it'),
  title: {
    default: 'Gamma CNC — Tornitura e fresatura CNC',
    template: '%s | Gamma CNC',
  },
  description:
    'Gamma CNC S.R.L. realizza lavorazioni di tornitura, fresatura e saldatura a Reggio Emilia.',
  applicationName: 'Gamma CNC',
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    siteName: 'Gamma CNC',
    title: 'Gamma CNC — Tornitura e fresatura CNC',
    description: 'Soluzioni industriali, tornitura, fresatura e saldatura a Reggio Emilia.',
  },
  twitter: {
    card: 'summary',
    title: 'Gamma CNC — Tornitura e fresatura CNC',
    description: 'Soluzioni industriali, tornitura, fresatura e saldatura a Reggio Emilia.',
  },
  icons: { icon: '/images/brand/favicon.png', apple: '/images/brand/favicon.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: 'https://www.gammacnc.it',
    email: company.directEmail,
    telephone: company.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Via Norvegia, 7–9',
      addressLocality: 'Reggio Emilia',
      postalCode: '42124',
      addressRegion: 'RE',
      addressCountry: 'IT',
    },
  };

  return (
    <html lang="it">
      <body>
        <a className="skip-link" href="#main-content">Vai al contenuto</a>
        <Header />
        <div id="main-content">{children}</div>
        <Footer />
        <ClientSystems />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
