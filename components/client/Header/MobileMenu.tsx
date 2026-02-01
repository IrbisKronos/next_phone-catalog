'use client';

import classNames from 'classnames';
import { useMenu } from './MenuProvider';
import { Topbar } from './Topbar';
import { Navigation } from './Navigation';
import styles from './MobileMenu.module.scss';

export const MobileMenu = () => {
  const { isMenuOpen } = useMenu();

  const getStyleMenu = () => {
    return classNames(styles.menu, {
      [styles['menu--show']]: isMenuOpen,
    });
  };

  return (
    <aside className={getStyleMenu()} id="menu">
      <Topbar icon="close" classNameProp={styles['menu__top-bar']} />
      <Navigation
        classNamesProps={[styles.menu__nav, styles.menu__favorites]}
      />
    </aside>
  );
};
