import Link from 'next/link';
import Image from 'next/image';
import classNames from 'classnames';
import styles from './Category.module.scss';

type Props = {
  category: 'phones' | 'tablets' | 'accessories';
  count: number;
  className?: string;
};

const categoryData = {
  phones: {
    title: 'Mobile phones',
    img: '/img/category-phones.webp',
  },
  tablets: {
    title: 'Tablets',
    img: '/img/category-tablets.webp',
  },
  accessories: {
    title: 'Accessories',
    img: '/img/category-accessories.webp',
  },
};

export const Category: React.FC<Props> = ({ category, count, className = '' }) => {
  const { title, img } = categoryData[category];

  return (
    <div className={classNames(styles.category, className)}>
      <Link
        href={`/${category}`}
        className={classNames(
          styles.category__link,
          styles[`category__link--${category}`],
        )}
      >
        <Image
          src={img}
          alt={title}
          width={368}
          height={368}
          className={classNames(
            styles.category__img,
            styles[`category__img--${category}`],
          )}
          quality={85}
        />
      </Link>
      <h3 className={styles.category__title}>{title}</h3>
      <p className={styles.category__text}>{count} models</p>
    </div>
  );
};
