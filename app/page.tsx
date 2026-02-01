import type { Metadata } from 'next';
import {
  getProducts,
  getNewProducts,
  getHotPriceProducts,
} from '@/lib/api/products';
import { PicturesSlider } from '@/components/client/Sliders/PicturesSlider';
import { ProductsCarousel } from '@/components/client/Sliders/ProductsCarousel';
import { Category } from '@/components/shared/Category/Category';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Nice Gadgets Store',
  description: 'Welcome to Nice Gadgets - shop phones, tablets and accessories',
};

export default async function HomePage() {
  const products = await getProducts();
  const newProducts = await getNewProducts(20);
  const hotPrices = await getHotPriceProducts(20);

  // Count products by category
  const phoneCount = products.filter((p) => p.category === 'phones').length;
  const tabletCount = products.filter((p) => p.category === 'tablets').length;
  const accessoryCount = products.filter(
    (p) => p.category === 'accessories',
  ).length;

  return (
    <>
      <section className={styles.section}>
        <h1 className={styles.title}>Welcome to Nice Gadgets store!</h1>
        <PicturesSlider />
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Brand new models</h2>
        <ProductsCarousel products={newProducts} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Shop by category</h2>
        <div className={styles.categories}>
          <Category category="phones" count={phoneCount} />
          <Category category="tablets" count={tabletCount} />
          <Category category="accessories" count={accessoryCount} />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Hot prices</h2>
        <ProductsCarousel products={hotPrices} />
      </section>
    </>
  );
}
