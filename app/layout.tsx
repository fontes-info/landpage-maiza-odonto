import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Dra. Maiza Dias Oliveira | Cirurgiã-Dentista – Codó, MA',
  description:
    'Dra. Maiza Dias Oliveira, Cirurgiã-Dentista (CRO-MA 9677) em Codó, MA. Especialista em Resina Composta, Lentes de Resina e Odontologia Estética. Agende sua consulta.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='pt-BR' className={`${geistSans.variable} h-full antialiased`}>
      <body className='min-h-full flex flex-col'>{children}</body>
    </html>
  );
}
