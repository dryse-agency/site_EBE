import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';

const manrope = Manrope({ variable: '--font-manrope', subsets: ['latin'] });
const siteUrl = 'https://ebe-distribuidora-marituba.eurenatosouza5.chatgpt.site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'EBE Distribuidora | Vitaminas, Suplementos e Produtos Naturais',
  description:
    'Vitaminas, suplementos e produtos naturais em Marituba–PA. Conheça a EBE Distribuidora, confira nossos horários e encontre a melhor rota.',
  icons: { icon: '/favicon.svg' },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'EBE Distribuidora | Vitaminas, Suplementos e Produtos Naturais',
    description:
      'Vitaminas, suplementos e produtos naturais em Marituba–PA. Confira os horários e encontre a melhor rota.',
    siteName: 'EBE Distribuidora',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'EBE Distribuidora — Vitaminas, suplementos e produtos naturais em Marituba–PA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EBE Distribuidora | Vitaminas, Suplementos e Produtos Naturais',
    description: 'Vitaminas, suplementos e produtos naturais em Marituba–PA.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${manrope.variable} antialiased`}>{children}</body>
    </html>
  );
}
