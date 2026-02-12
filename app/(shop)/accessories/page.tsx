import { Metadata } from 'next';
import { getCatalogData } from '@/lib/helpers/catalogPageHelpers';
import { CatalogPage } from '@/components/shared/CatalogPage/CatalogPage';

export const metadata: Metadata = {
  title: 'Accessories',
  description:
    'Browse our collection of accessories - cases, chargers, and more at competitive prices',
  openGraph: {
    title: 'Accessories | Nice Gadgets',
    description: 'Shop the latest accessories at Nice Gadgets',
  },
};

type Props = {
  searchParams: Promise<{
    sort?: string;
    perPage?: string;
    page?: string;
  }>;
};

export default async function AccessoriesPage({ searchParams }: Props) {
  const params = await searchParams;
  const data = await getCatalogData('accessories', params);

  return (
    <CatalogPage
      category="accessories"
      title="Accessories"
      {...data}
    />
  );
}
