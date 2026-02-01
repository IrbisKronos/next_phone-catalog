import Link from 'next/link';
import Image from 'next/image';
import classNames from 'classnames';
import styles from './Logo.module.scss';

type Props = {
  className?: string;
};

export const Logo: React.FC<Props> = ({ className }) => {
  return (
    <Link href="/" className={classNames(styles.logo, className)}>
      <picture className={styles.logo__picture}>
        <source
          srcSet="/img/logo/logo-desctop.svg"
          media="(min-width: 1200px)"
          type="image/svg+xml"
        />
        <Image
          src="/img/logo/logo-mobile.svg"
          alt="Nice Gadgets logo"
          width={64}
          height={22}
          unoptimized
        />
      </picture>
    </Link>
  );
};
