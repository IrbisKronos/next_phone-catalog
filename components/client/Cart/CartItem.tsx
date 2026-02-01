'use client';

import Image from 'next/image';
import classNames from 'classnames';
import { useCart, CartProduct } from './CartProvider';
import styles from './CartItem.module.scss';

type Props = {
  product: CartProduct;
};

export const CartItem: React.FC<Props> = ({ product }) => {
  const { name, itemId, image, price, quantity } = product;
  const { removeItem, updateQuantity } = useCart();

  const currentPrice = price * quantity;

  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(itemId, quantity - 1);
    }
  };

  const handleIncrement = () => {
    updateQuantity(itemId, quantity + 1);
  };

  return (
    <div className={styles['cart-item']}>
      <button
        className={classNames(
          'icon',
          'icon--close',
          styles['cart-item__close'],
        )}
        onClick={() => removeItem(itemId)}
      />

      <div className={styles['cart-item__image']}>
        <Image
          src={`/${image}`}
          alt={name}
          width={66}
          height={66}
          style={{ objectFit: 'contain' }}
          quality={85}
        />
      </div>

      <p className={styles['cart-item__name']}>{name}</p>

      <div className={classNames(styles['cart-item__counter'], styles.counter)}>
        <button
          className={classNames(styles.counter__button, styles.counter__item, {
            [styles['counter__button--disabled']]: quantity === 1,
          })}
          onClick={handleDecrement}
        >
          -
        </button>

        <span
          className={classNames(styles.counter__value, styles.counter__item)}
        >
          {quantity}
        </span>

        <button
          className={classNames(styles.counter__button, styles.counter__item)}
          onClick={handleIncrement}
        >
          +
        </button>
      </div>

      <p className={styles['cart-item__price']}>${currentPrice}</p>
    </div>
  );
};
