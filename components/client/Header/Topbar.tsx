'use client';

import classNames from 'classnames';
import { Logo } from '@/components/shared/Logo/Logo';
import { useMenu } from './MenuProvider';
import styles from './Topbar.module.scss';

type Props = {
  icon: string;
  classNameProp?: string;
};

export const Topbar: React.FC<Props> = ({ icon, classNameProp }) => {
  const { toggleMenu } = useMenu();

  return (
    <div className={classNames(styles['top-bar'], classNameProp)}>
      <Logo />

      <div className={classNames(styles['top-bar__button'])}>
        <button className={`icon icon--${icon}`} onClick={toggleMenu} />
      </div>
    </div>
  );
};
