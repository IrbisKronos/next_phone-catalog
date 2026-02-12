import type { Metadata } from 'next';
import { CartProvider } from '@/components/client/Cart/CartProvider';
import { FavoritesProvider } from '@/components/client/Favorites/FavoritesProvider';
import { MenuProvider } from '@/components/client/Header/MenuProvider';
import { Header } from '@/components/client/Header/Header';
import { MobileMenu } from '@/components/client/Header/MobileMenu';
import { Footer } from '@/components/shared/Footer/Footer';
import './globals.scss';

export const metadata: Metadata = {
  title: {
    default: 'Nice Gadgets Store',
    template: '%s | Nice Gadgets',
  },
  description: 'Shop phones, tablets and accessories at competitive prices',
  keywords: ['phones', 'tablets', 'accessories', 'gadgets', 'electronics'],
  authors: [{ name: 'Nice Gadgets Team' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://nice-gadgets.com',
    siteName: 'Nice Gadgets',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <CartProvider>
          <FavoritesProvider>
            <MenuProvider>
              <Header />
              <MobileMenu />
              <main className="main">
                <div className="container">
                  {children}
                </div>
              </main>
              <Footer />
            </MenuProvider>
          </FavoritesProvider>
        </CartProvider>
      </body>
    </html>
  );
}
