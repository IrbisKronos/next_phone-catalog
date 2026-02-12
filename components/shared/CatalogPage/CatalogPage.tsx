import { Breadcrumbs } from '@/components/shared/Breadcrumbs/Breadcrumbs';
import { Dropdown } from '@/components/client/Filters/Dropdown';
import { ProductCard } from '@/components/shared/ProductCard/ProductCard';
import { Pagination } from '@/components/client/Pagination/Pagination';
import { Product } from '@/types/Product';
import styles from './CatalogPage.module.scss';

type Props = {
  category: string;
  title: string;
  totalCount: number;
  products: Product[];
  currentPage: number;
  totalPages: number;
};

export const CatalogPage: React.FC<Props> = ({
  category,
  title,
  totalCount,
  products,
  currentPage,
  totalPages,
}) => {
  return (
    <div className={styles.catalog}>
      <Breadcrumbs category={category} className={styles.breadcrumbs} />

      <h1 className={styles.title}>{title}</h1>
      <p className={styles.count}>{totalCount} models</p>

      <div className={styles.filters}>
        <Dropdown name="sort" />
        <Dropdown name="perPage" />
      </div>

      <div className={styles.products}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} />
      )}
    </div>
  );
};
