import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Favorites',
  description: 'Your favorite gadgets saved for later',
};

export default function FavoritesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
