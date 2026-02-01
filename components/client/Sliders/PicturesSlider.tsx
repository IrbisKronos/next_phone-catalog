'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import classNames from 'classnames';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './PicturesSlider.module.scss';

const pictures = [
  '/img/slider/picture-1-desk.jpg',
  '/img/slider/picture-2-desk.jpg',
  '/img/slider/picture-3-desk.jpg',
];

export const PicturesSlider = React.memo(() => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={styles['slider-container']}>
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        speed={500}
        slidesPerView={1}
        navigation={{
          nextEl: `.${styles.next}`,
          prevEl: `.${styles.prev}`,
        }}
        pagination={{
          el: `.${styles['custom-dots']}`,
          clickable: true,
          renderBullet: (index, className) => {
            return `<button class="${className} ${styles.dot} ${index === activeIndex ? styles['dot--active'] : ''}"></button>`;
          },
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className={styles['slick-slider']}
      >
        {pictures.map((picture, index) => (
          <SwiperSlide key={index} className={styles['slick-slider__slide']}>
            <Image
              src={picture}
              alt={`picture-slide-${index}`}
              width={1040}
              height={400}
              className={styles['slide-image']}
              quality={85}
              priority={index === 0}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Arrows */}
      <button className={classNames(styles.arrow, styles.prev)}>
        <span className="icon icon--arrow icon--arrow--left"></span>
      </button>
      <button className={classNames(styles.arrow, styles.next)}>
        <span className="icon icon--arrow icon--arrow--right"></span>
      </button>

      {/* Custom Pagination Dots */}
      <div className={styles['custom-dots']}></div>
    </div>
  );
});

PicturesSlider.displayName = 'PicturesSlider';
