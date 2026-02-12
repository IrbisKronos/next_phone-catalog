import { Metadata } from 'next';
import { getCatalogData } from '@/lib/helpers/catalogPageHelpers';
import { CatalogPage } from '@/components/shared/CatalogPage/CatalogPage';

export const metadata: Metadata = {
  title: 'Mobile Phones',
  description:
    'Browse our collection of mobile phones - iPhone, Samsung, and more at competitive prices',
  openGraph: {
    title: 'Mobile Phones | Nice Gadgets',
    description: 'Shop the latest mobile phones at Nice Gadgets',
  },
};

type Props = {
  searchParams: Promise<{
    sort?: string;
    perPage?: string;
    page?: string;
  }>;
};

export default async function PhonesPage({ searchParams }: Props) {
  const params = await searchParams;
  const data = await getCatalogData('phones', params);

  return (
    <CatalogPage
      category="phones"
      title="Mobile phones"
      {...data}
    />
  );
}
