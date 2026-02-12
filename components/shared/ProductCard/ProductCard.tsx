import Link from 'next/link';
import Image from 'next/image';
import classNames from 'classnames';
import { Product } from '@/types/Product';
import { Price } from '../Price/Price';
import { ProductActions } from '@/components/client/ProductActions/ProductActions';
import styles from './ProductCard.module.scss';

type Props = {
  product: Product;
  classNameProp?: string;
};

export const ProductCard: React.FC<Props> = ({
  product,
  classNameProp = '',
}) => {
  const {
    itemId,
    category,
    name,
    fullPrice,
    price,
    screen,
    capacity,
    ram,
    image,
  } = product;

  const link = `/${category}/${itemId}`;

  return (
    <article className={classNames(styles.productCard, classNameProp)}>
      <Link href={link} className={styles.imageContainer}>
        <Image
          src={`/${image}`}
          alt={name}
          width={208}
          height={196}
          className={styles.img}
          style={{ objectFit: 'contain' }}
          quality={85}
        />
      </Link>

      <Link href={link} className={styles.productCard__titleLink}>
        <h3 className={styles.productCard__title}>{name}</h3>
      </Link>

      <Price
        price={price}
        fullPrice={fullPrice}
        classNameProp={styles.productCard__price}
      />

      <hr className="divider"></hr>

      <div className={classNames(styles.productCard__info, styles.info)}>
        <div className={styles.info__item}>
          <span className={styles.info__itemTitle}>Screen</span>

          <span className={styles.info__itemValue}>{screen}</span>
        </div>

        <div className={styles.info__item}>
          <span className={styles.info__itemTitle}>Capacity</span>

          <span className={styles.info__itemValue}>{capacity}</span>
        </div>

        <div className={styles.info__item}>
          <span className={styles.info__itemTitle}>RAM</span>

          <span className={styles.info__itemValue}>{ram}</span>
        </div>
      </div>

      <ProductActions product={product} />
    </article>
  );
};
