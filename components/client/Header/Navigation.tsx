'use client';

import classNames from 'classnames';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/components/client/Cart/CartProvider';
import { useFavorites } from '@/components/client/Favorites/FavoritesProvider';
import { useMenu } from './MenuProvider';
import styles from './Navigation.module.scss';

type Props = {
  classNamesProps: string[];
};

export const Navigation: React.FC<Props> = ({ classNamesProps }) => {
  const { items: cartProducts } = useCart();
  const { items: favorites } = useFavorites();
  const { closeMenu } = useMenu();
  const pathname = usePathname();

  const favoritesCount = favorites.length;
  const cartCountItems = cartProducts.reduce((totalCount, currentProduct) => {
    return totalCount + currentProduct.quantity;
  }, 0);

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  const getLinkStyle = (active: boolean, ...classes: string[]) => {
    return classNames(styles.nav__link, ...classes, {
      [styles['nav__link--active']]: active,
    });
  };

  return (
    <nav className={classNames(styles.nav, classNamesProps[0])}>
      <ul className={styles.nav__list}>
        <li className={styles.nav__item}>
          <Link
            href="/"
            className={getLinkStyle(isActive('/'))}
            onClick={closeMenu}
          >
            home
          </Link>
        </li>

        <li className={styles.nav__item}>
          <Link
            href="/phones"
            className={getLinkStyle(isActive('/phones'))}
            onClick={closeMenu}
          >
            phones
          </Link>
        </li>

        <li className={styles.nav__item}>
          <Link
            href="/tablets"
            className={getLinkStyle(isActive('/tablets'))}
            onClick={closeMenu}
          >
            tablets
          </Link>
        </li>

        <li className={styles.nav__item}>
          <Link
            href="/accessories"
            className={getLinkStyle(isActive('/accessories'))}
            onClick={closeMenu}
          >
            accessories
          </Link>
        </li>
      </ul>

      <ul className={classNames(styles.nav__favorites, classNamesProps[1])}>
        <li
          className={classNames(
            styles.nav__item,
            styles['nav__item--favorite'],
          )}
        >
          <Link
            href="/favorites"
            className={getLinkStyle(
              isActive('/favorites'),
              styles['nav__link--favorite'],
              styles.favorites,
              'icon',
              'icon--like',
            )}
            onClick={closeMenu}
          >
            {favoritesCount !== 0 && (
              <span className={styles.favorites__count}>{favoritesCount}</span>
            )}
          </Link>
        </li>

        <li
          className={classNames(
            styles.nav__item,
            styles['nav__item--favorite'],
          )}
        >
          <Link
            href="/cart"
            className={getLinkStyle(
              isActive('/cart'),
              styles['nav__link--favorite'],
              styles.favorites,
              'icon',
              'icon--cart',
            )}
            onClick={closeMenu}
          >
            {cartCountItems !== 0 && (
              <span className={styles.favorites__count}>{cartCountItems}</span>
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
};
