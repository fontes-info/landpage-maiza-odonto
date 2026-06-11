import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dra. Maiza Dias Oliveira | Cirurgiã-Dentista – Codó, MA',
  description:
    'Dra. Maiza Dias Oliveira, Cirurgiã-Dentista (CRO-MA 9677) em Codó, MA. Especialista em Resina Composta, Lentes de Resina e Odontologia Estética. Agende sua consulta e transforme seu sorriso.',
  keywords: [
    'cirurgiã-dentista Codó',
    'odontologia estética Maranhão',
    'lentes de resina',
    'resina composta',
    'Dra. Maiza Dias',
  ],
  openGraph: {
    title: 'Dra. Maiza Dias Oliveira | Cirurgiã-Dentista – Codó, MA',
    description:
      'Especialista em Odontologia Estética e Restauradora. Transforme seu sorriso com cuidado, técnica e excelência.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='pt-BR'
      className={`${cormorant.variable} ${dmSans.variable} h-full`}
    >
      <body className='min-h-full flex flex-col antialiased' suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
