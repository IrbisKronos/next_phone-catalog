import classNames from 'classnames';
import styles from './Price.module.scss';

type Props = {
  price: number | undefined;
  fullPrice: number | undefined;
  classNameProp?: string;
  className?: string;
};

export const Price: React.FC<Props> = ({
  price,
  fullPrice,
  classNameProp = '',
  className = '',
}) => {
  return (
    <p className={classNames(styles.price, classNameProp, className)}>
      ${price}
      {fullPrice && fullPrice !== price && (
        <>
          &nbsp;
          <span className={styles.price__fullPrice}>${fullPrice}</span>
        </>
      )}
    </p>
  );
};
