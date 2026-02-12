import { Breadcrumbs } from '@/components/shared/Breadcrumbs/Breadcrumbs';
import { GoToBack } from '@/components/client/GoToBack/GoToBack';
import { ImagesCarousel } from '@/components/client/Sliders/ImagesCarousel';
import { ProductVariations } from '@/components/client/ProductVariations/ProductVariations';
import { ProductActions } from '@/components/client/ProductActions/ProductActions';
import { Price } from '@/components/shared/Price/Price';
import { ProductsCarousel } from '@/components/client/Sliders/ProductsCarousel';
import { Product } from '@/types/Product';
import { ProductData } from '@/types/ProductData';
import styles from './ProductDetailPage.module.scss';

type Props = {
  product: Product;
  details: ProductData;
  suggestedProducts: Product[];
};

export const ProductDetailPage: React.FC<Props> = ({
  product,
  details,
  suggestedProducts,
}) => {
  return (
    <div className={styles.product}>
      <Breadcrumbs category={product.category} productName={product.name} className={styles.breadcrumbs} />

      <GoToBack className={styles.back} />

      <h1 className={styles.title}>{details.name}</h1>

      <div className={styles.main}>
        <div className={styles.images}>
          <ImagesCarousel images={details.images} name={product.name} />
        </div>

        <div className={styles.info}>
          <ProductVariations
            category={product.category}
            namespaceId={details.namespaceId}
            currentColor={details.color}
            currentCapacity={details.capacity}
            colorsAvailable={details.colorsAvailable}
            capacityAvailable={details.capacityAvailable}
          />

          <Price price={product.price} fullPrice={product.fullPrice} className={styles.price} />

          <ProductActions product={product} />

          <div className={styles.specs}>
            <div className={styles.specs__row}>
              <span className={styles.specs__label}>Screen</span>
              <span className={styles.specs__value}>{details.screen}</span>
            </div>
            <div className={styles.specs__row}>
              <span className={styles.specs__label}>Resolution</span>
              <span className={styles.specs__value}>{details.resolution}</span>
            </div>
            <div className={styles.specs__row}>
              <span className={styles.specs__label}>Processor</span>
              <span className={styles.specs__value}>{details.processor}</span>
            </div>
            <div className={styles.specs__row}>
              <span className={styles.specs__label}>RAM</span>
              <span className={styles.specs__value}>{details.ram}</span>
            </div>
          </div>
        </div>
      </div>

      <section className={styles.about}>
        <h2 className={styles.subtitle}>About</h2>
        {details.description.map((desc, index) => (
          <div key={index} className={styles.about__item}>
            <h3 className={styles.about__title}>{desc.title}</h3>
            {desc.text.map((paragraph, i) => (
              <p key={i} className={styles.about__text}>{paragraph}</p>
            ))}
          </div>
        ))}
      </section>

      <section className={styles.tech}>
        <h2 className={styles.subtitle}>Tech specs</h2>
        <div className={styles.tech__list}>
          <div className={styles.tech__row}>
            <span className={styles.tech__label}>Screen</span>
            <span className={styles.tech__value}>{details.screen}</span>
          </div>
          <div className={styles.tech__row}>
            <span className={styles.tech__label}>Resolution</span>
            <span className={styles.tech__value}>{details.resolution}</span>
          </div>
          <div className={styles.tech__row}>
            <span className={styles.tech__label}>Processor</span>
            <span className={styles.tech__value}>{details.processor}</span>
          </div>
          <div className={styles.tech__row}>
            <span className={styles.tech__label}>RAM</span>
            <span className={styles.tech__value}>{details.ram}</span>
          </div>
          <div className={styles.tech__row}>
            <span className={styles.tech__label}>Built in memory</span>
            <span className={styles.tech__value}>{details.capacity}</span>
          </div>
          <div className={styles.tech__row}>
            <span className={styles.tech__label}>Camera</span>
            <span className={styles.tech__value}>{details.camera}</span>
          </div>
          <div className={styles.tech__row}>
            <span className={styles.tech__label}>Zoom</span>
            <span className={styles.tech__value}>{details.zoom}</span>
          </div>
          <div className={styles.tech__row}>
            <span className={styles.tech__label}>Cell</span>
            <span className={styles.tech__value}>{details.cell.join(', ')}</span>
          </div>
        </div>
      </section>

      <section className={styles.suggested}>
        <ProductsCarousel products={suggestedProducts} title="You may also like" />
      </section>
    </div>
  );
};
