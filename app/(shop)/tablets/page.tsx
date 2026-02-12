import { Metadata } from 'next';
import { getCatalogData } from '@/lib/helpers/catalogPageHelpers';
import { CatalogPage } from '@/components/shared/CatalogPage/CatalogPage';

export const metadata: Metadata = {
  title: 'Tablets',
  description:
    'Browse our collection of tablets - iPad, Samsung Galaxy Tab, and more at competitive prices',
  openGraph: {
    title: 'Tablets | Nice Gadgets',
    description: 'Shop the latest tablets at Nice Gadgets',
  },
};

type Props = {
  searchParams: Promise<{
    sort?: string;
    perPage?: string;
    page?: string;
  }>;
};

export default async function TabletsPage({ searchParams }: Props) {
  const params = await searchParams;
  const data = await getCatalogData('tablets', params);

  return (
    <CatalogPage
      category="tablets"
      title="Tablets"
      {...data}
    />
  );
}
