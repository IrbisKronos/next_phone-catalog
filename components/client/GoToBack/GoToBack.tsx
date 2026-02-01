'use client';

import { useRouter } from 'next/navigation';
import classNames from 'classnames';
import styles from './GoToBack.module.scss';

type Props = {
  className?: string;
};

export const GoToBack: React.FC<Props> = ({ className = '' }) => {
  const router = useRouter();

  return (
    <button
      type="button"
      className={classNames(styles.back, className)}
      onClick={() => router.back()}
    >
      <span
        className={classNames('icon', 'icon--arrow', 'icon--arrow--left')}
      />
      <span className={styles.back__text}>Back</span>
    </button>
  );
};
