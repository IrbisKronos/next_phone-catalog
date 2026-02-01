'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import classNames from 'classnames';
import { Product } from '@/types/Product';
import styles from './Breadcrumbs.module.scss';

type Props = {
  products?: Product[];
  classNameProps?: string;
  className?: string;
  category?: string;
  productName?: string;
};

export const Breadcrumbs: React.FC<Props> = ({
  products = [],
  classNameProps = '',
  className = '',
  productName,
}) => {
  const pathname = usePathname();
  const breadcrumbs = pathname.split('/').filter(path => path);

  const lastSegment = breadcrumbs[breadcrumbs.length - 1];
  const currentProduct = productName
    ? { name: productName }
    : products.find(product => product.itemId === lastSegment)
      || { name: lastSegment };

  breadcrumbs.pop();
  breadcrumbs.push(currentProduct.name);

  return (
    <div className={classNames(styles.breadcrumbs, classNameProps, className)}>
      <Link
        href="/"
        className={classNames(
          'icon',
          'icon--home',
          styles['breadcrumbs__item--link'],
        )}
      />

      {breadcrumbs.map((crumb, index) => {
        const routeTo = `/${breadcrumbs.slice(0, index + 1).join('/')}`;
        const isLast = index === breadcrumbs.length - 1;
        const crumbName = crumb.charAt(0).toUpperCase() + crumb.slice(1);

        return (
          <React.Fragment key={index}>
            <span
              className={classNames(
                styles.icon__arrow,
                'icon',
                'icon--arrow',
                'icon--arrow--right',
              )}
            ></span>
            {!isLast ? (
              <Link
                href={routeTo}
                className={classNames(
                  styles.breadcrumbs__item,
                  styles['breadcrumbs__item--link'],
                )}
              >
                {crumbName}
              </Link>
            ) : (
              <span
                className={classNames(
                  styles.breadcrumbs__item,
                  styles['breadcrumbs__item--last'],
                )}
              >
                {crumbName}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
