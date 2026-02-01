'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import classNames from 'classnames';
import styles from './ImagesCarousel.module.scss';

type Props = {
  images: string[];
  name: string;
  classNameProp?: string;
};

export const ImagesCarousel: React.FC<Props> = ({ images, name, classNameProp }) => {
  const [mainImage, setMainImage] = useState<string>('');

  useEffect(() => {
    setMainImage(images[0]);
  }, [images]);

  const chooseMainImage = (image: string) => {
    setMainImage(image);
  };

  return (
    <div className={classNames(styles['images-block'], classNameProp)}>
      <div className={styles['images-block__main']}>
        <Image
          className={styles.img}
          src={`/${mainImage}`}
          alt={`${name}-main`}
          width={464}
          height={464}
          style={{ objectFit: 'contain' }}
          quality={85}
          priority
        />
      </div>

      <div
        className={classNames(
          styles['images-block__thumbnail'],
          styles.thumbnail,
        )}
      >
        {images.map((image, index) => {
          return (
            <div
              key={index}
              className={classNames(styles.thumbnail__image, {
                [styles['thumbnail__image--active']]: image === mainImage,
              })}
              onClick={() => chooseMainImage(image)}
            >
              <Image
                src={`/${image}`}
                alt={`${name}-${index}`}
                width={80}
                height={80}
                className={styles.img}
                style={{ objectFit: 'contain' }}
                quality={85}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
