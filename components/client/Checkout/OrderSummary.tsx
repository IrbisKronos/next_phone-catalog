'use client';

import Image from 'next/image';
import { Product } from '@/types/Product';
import { Price } from '@/components/shared/Price/Price';
import styles from './OrderSummary.module.scss';

interface CartItem {
  product: Product;
  quantity: number;
}

interface OrderSummaryProps {
  items: CartItem[];
  totalPrice: number;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  items,
  totalPrice,
}) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={styles.summary}>
      <h2 className={styles.summary__title}>Order Summary</h2>

      <div className={styles.summary__items}>
        {items.map(({ product, quantity }) => (
          <div key={product.itemId} className={styles.item}>
            <div className={styles.item__image}>
              <Image
                src={`/${product.image}`}
                alt={product.name}
                width={64}
                height={64}
                style={{ objectFit: 'contain' }}
              />
            </div>

            <div className={styles.item__details}>
              <h3 className={styles.item__name}>{product.name}</h3>
              <p className={styles.item__quantity}>Quantity: {quantity}</p>
            </div>

            <div className={styles.item__price}>
              <Price price={product.price} fullPrice={product.fullPrice} />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.summary__divider}></div>

      <div className={styles.summary__total}>
        <div className={styles.summary__row}>
          <span className={styles.summary__label}>Items:</span>
          <span className={styles.summary__value}>{totalItems}</span>
        </div>

        <div className={styles.summary__row}>
          <span className={styles.summary__label}>Total:</span>
          <span className={styles.summary__price}>${totalPrice}</span>
        </div>
      </div>
    </div>
  );
};
