import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductById, getProductDetails, getSuggestedProducts } from '@/lib/api/products';
import { generateProductStaticParams, generateProductMetadata } from '@/lib/helpers/productPageHelpers';
import { ProductDetailPage } from '@/components/shared/ProductDetailPage/ProductDetailPage';

type Props = {
  params: Promise<{ itemId: string }>;
};

export async function generateStaticParams() {
  return generateProductStaticParams('accessories');
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { itemId } = await params;
  return generateProductMetadata(itemId);
}

export default async function AccessoryDetailPage({ params }: Props) {
  const { itemId } = await params;
  const product = await getProductById(itemId);
  const details = await getProductDetails(itemId);

  if (!product || !details) {
    notFound();
  }

  const suggestedProducts = await getSuggestedProducts(itemId, 10);

  return (
    <ProductDetailPage
      product={product}
      details={details}
      suggestedProducts={suggestedProducts}
    />
  );
}

export const revalidate = 3600;
