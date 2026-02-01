'use client';

import { useFavorites } from '@/components/client/Favorites/FavoritesProvider';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs/Breadcrumbs';
import { ProductCard } from '@/components/shared/ProductCard/ProductCard';
import styles from './page.module.scss';

export default function FavoritesPage() {
  const { items: favorites } = useFavorites();

  return (
    <div className={styles.favorites}>
      <Breadcrumbs className={styles.breadcrumbs} />

      <h1 className={styles.title}>Favorites</h1>

      <p className={styles.count}>{favorites.length} models</p>

      <div className={styles.products}>
        {favorites.length === 0 ? (
          <p className={styles.empty}>
            You do not have any favorite products yet
          </p>
        ) : (
          favorites.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </div>
  );
}
