import { Metadata } from 'next';
import { getProductsByCategory } from '@/lib/api/products';
import { sortProducts, paginateProducts, getTotalPages, parseSortParam } from '@/lib/api/filters';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs/Breadcrumbs';
import { Dropdown } from '@/components/client/Filters/Dropdown';
import { ProductCard } from '@/components/shared/ProductCard/ProductCard';
import { Pagination } from '@/components/client/Pagination/Pagination';
import styles from './page.module.scss';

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
  const products = await getProductsByCategory('phones');

  const sort = parseSortParam(params.sort);
  const perPage = params.perPage
    ? (Number.isNaN(Number(params.perPage)) ? -1 : Number(params.perPage))
    : 16;
  const currentPage = Number(params.page) || 1;

  const sortedProducts = sortProducts(products, sort);
  const paginatedProducts = paginateProducts(sortedProducts, currentPage, perPage);
  const totalPages = getTotalPages(products.length, perPage);

  return (
    <div className={styles.catalog}>
      <Breadcrumbs category="phones" className={styles.breadcrumbs} />

      <h1 className={styles.title}>Mobile phones</h1>
      <p className={styles.count}>{products.length} models</p>

      <div className={styles.filters}>
        <Dropdown name="sort" />
        <Dropdown name="perPage" />
      </div>

      <div className={styles.products}>
        {paginatedProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} />
      )}
    </div>
  );
}
