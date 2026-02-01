'use client';

import { useRouter } from 'next/navigation';
import { useCart } from '@/components/client/Cart/CartProvider';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs/Breadcrumbs';
import { CartItem } from '@/components/client/Cart/CartItem';
import { EmptyCart } from '@/components/client/Cart/EmptyCart';
import classNames from 'classnames';
import styles from './page.module.scss';

export default function CartPage() {
  const router = useRouter();
  const { items, totalPrice, totalItems } = useCart();

  const handleCheckout = () => {
    router.push('/checkout');
  };

  return (
    <div className={styles.cart}>
      <Breadcrumbs className={styles.breadcrumbs} />
      <h1 className={styles.title}>Cart</h1>

      {totalItems > 0 ? (
        <>
          <div className={styles.items}>
            {items.map(item => (
              <CartItem key={item.id} product={item} />
            ))}
          </div>

          <div className={styles.summary}>
            <div className={styles.summary__info}>
              <div className={styles.summary__price}>\${totalPrice}</div>
              <div className={styles.summary__count}>
                Total for {totalItems} items
              </div>
            </div>

            <hr className="divider" />

            <button
              className={classNames('button', styles.summary__button)}
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </div>
        </>
      ) : (
        <EmptyCart />
      )}
    </div>
  );
}
