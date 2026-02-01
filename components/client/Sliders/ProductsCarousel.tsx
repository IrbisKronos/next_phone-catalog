'use client';

import React, { useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import classNames from 'classnames';
import { Product } from '@/types/Product';
import { ProductCard } from '@/components/shared/ProductCard/ProductCard';

import 'swiper/css';
import 'swiper/css/navigation';
import styles from './ProductsCarousel.module.scss';

interface Props {
  products: Product[];
  title?: string;
}

export const ProductsCarousel: React.FC<Props> = React.memo(({ products, title }) => {
  const filteredProducts = useMemo(() => {
    return products.filter((_, index) => index < 20);
  }, [products]);

  return (
    <div className={styles['slider-container']}>
      <div className={styles.header}>
        {title && <h2 className={styles.title}>{title}</h2>}

        <div className={styles.arrows}>
          <button
            type="button"
            className={classNames(styles.arrow, styles.prev)}
            aria-label="Previous"
          />
          <button
            type="button"
            className={classNames(styles.arrow, styles.next)}
            aria-label="Next"
          />
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        spaceBetween={16}
        slidesPerView={1}
        navigation={{
          nextEl: `.${styles.next}`,
          prevEl: `.${styles.prev}`,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 16,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 16,
          },
        }}
        className={styles.slider}
      >
        {filteredProducts.map(product => (
          <SwiperSlide key={product.id} className={styles.slide}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
});

ProductsCarousel.displayName = 'ProductsCarousel';
