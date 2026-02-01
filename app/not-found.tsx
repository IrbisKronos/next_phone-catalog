import Link from 'next/link';
import Image from 'next/image';
import styles from './not-found.module.scss';

export default function NotFound() {
  return (
    <div className={styles.notfound}>
      <Image
        src="/img/page-not-found.png"
        alt="Page not found"
        width={200}
        height={200}
        className={styles.notfound__img}
        quality={85}
      />
      <h1 className={styles.notfound__title}>Page not found</h1>
      <Link href="/" className={styles.notfound__link}>
        Back to home
      </Link>
    </div>
  );
}
