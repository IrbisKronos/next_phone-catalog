'use client';

import Image from 'next/image';
import styles from './EmptyCart.module.scss';

export const EmptyCart = () => {
  return (
    <div className={styles['empty-cart']}>
      <p className={styles['empty-cart__text']}>Your cart is empty</p>
      <Image
        src="/img/cart-is-empty.png"
        alt="Your cart is empty"
        width={200}
        height={200}
        className={styles['empty-cart__img']}
        quality={85}
      />
    </div>
  );
};
