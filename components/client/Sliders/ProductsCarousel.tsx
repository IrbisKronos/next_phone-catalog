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
}

export const ProductsCarousel: React.FC<Props> = React.memo(({ products }) => {
  const filteredProducts = useMemo(() => {
    return products.filter((_, index) => index < 20);
  }, [products]);

  return (
    <div className={styles['slider-container']}>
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

      {/* Custom Navigation Arrows */}
      <div className={classNames(styles.arrow, styles.prev)} />
      <div className={classNames(styles.arrow, styles.next)} />
    </div>
  );
});

ProductsCarousel.displayName = 'ProductsCarousel';
