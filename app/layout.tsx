import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Oliva Scarf — Doğadan Gelen Zarafet',
  description: 'Doğadan ilham alan, zamansız eşarp ve şal koleksiyonları.',
  metadataBase: new URL('https://oliva-scarf.mehmet-cosar248.chatgpt.site'),
  openGraph: {
    title: 'Oliva Scarf — Doğadan Gelen Zarafet',
    description: 'Doğadan ilham alan, zamansız eşarp ve şal koleksiyonları.',
    images: [{ url: '/og.png', width: 1792, height: 920, alt: 'Oliva Scarf — Doğadan Gelen Zarafet' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oliva Scarf — Doğadan Gelen Zarafet',
    description: 'Doğadan ilham alan, zamansız eşarp ve şal koleksiyonları.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        {children}
      </body>
    </html>
  );
}
