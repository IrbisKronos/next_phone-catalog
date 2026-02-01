'use client';

import classNames from 'classnames';
import { Product } from '@/types/Product';
import { useCart } from '@/components/client/Cart/CartProvider';
import { useFavorites } from '@/components/client/Favorites/FavoritesProvider';
import styles from './ProductActions.module.scss';

type Props = {
  product: Product;
};

export const ProductActions: React.FC<Props> = ({ product }) => {
  const { items: cartItems, addItem: addToCart, removeItem: removeFromCart } = useCart();
  const { items: favorites, addItem: addToFavorites, removeItem: removeFromFavorites } = useFavorites();

  const isInCart = cartItems.some(item => item.itemId === product.itemId);
  const isInFavorites = favorites.some(item => item.itemId === product.itemId);

  const handleToggleCart = () => {
    if (isInCart) {
      removeFromCart(product.itemId);
    } else {
      addToCart(product);
    }
  };

  const handleToggleFavorites = () => {
    if (isInFavorites) {
      removeFromFavorites(product.itemId);
    } else {
      addToFavorites(product);
    }
  };

  return (
    <div className={classNames(styles['actions-buttons'])}>
      <button
        className={classNames(styles['actions-buttons__button'], 'button', {
          'button--selected': isInCart,
        })}
        onClick={handleToggleCart}
        aria-pressed={isInCart}
        title={isInCart ? 'Remove from cart' : 'Add to cart'}
      >
        {isInCart ? 'Added to cart' : 'Add to cart'}
      </button>
      <button
        className={classNames(styles['actions-buttons__favorite'], 'icon', {
          'icon--like': !isInFavorites,
          'icon--heart-red': isInFavorites,
        })}
        onClick={handleToggleFavorites}
        aria-pressed={isInFavorites}
        title={isInFavorites ? 'Remove from favorites' : 'Add to favorites'}
      ></button>
    </div>
  );
};
