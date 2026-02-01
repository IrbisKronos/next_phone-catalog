'use client';

import Link from 'next/link';
import classNames from 'classnames';
import styles from './ProductVariations.module.scss';

type Props = {
  category: string;
  namespaceId: string;
  currentColor: string;
  currentCapacity: string;
  colorsAvailable: string[];
  capacityAvailable: string[];
};

function buildVariantUrl(
  category: string,
  namespaceId: string,
  capacity: string,
  color: string,
) {
  return `/${category}/${namespaceId}-${capacity.toLowerCase()}-${color}`;
}

export const ProductVariations: React.FC<Props> = ({
  category,
  namespaceId,
  currentColor,
  currentCapacity,
  colorsAvailable,
  capacityAvailable,
}) => {
  return (
    <div className={styles.variations}>
      <div className={styles.variations__section}>
        <p className={styles.variations__label}>Available colors</p>
        <div className={styles.variations__colors}>
          {colorsAvailable.map(color => (
            <Link
              key={color}
              href={buildVariantUrl(category, namespaceId, currentCapacity, color)}
              className={classNames(
                'circle-color',
                `circle-color--${color}`,
                { 'circle-color--active': color === currentColor },
              )}
              title={color}
            />
          ))}
        </div>
      </div>

      <hr className="divider" />

      <div className={styles.variations__section}>
        <p className={styles.variations__label}>Select capacity</p>
        <div className={styles.variations__capacities}>
          {capacityAvailable.map(capacity => (
            <Link
              key={capacity}
              href={buildVariantUrl(category, namespaceId, capacity, currentColor)}
              className={classNames(styles.variations__capacity, {
                [styles['variations__capacity--active']]: capacity === currentCapacity,
              })}
            >
              {capacity}
            </Link>
          ))}
        </div>
      </div>

      <hr className="divider" />
    </div>
  );
};
