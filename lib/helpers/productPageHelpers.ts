import { Metadata } from 'next';
import { getProducts, getProductById } from '@/lib/api/products';

export async function generateProductStaticParams(category: string) {
  const products = await getProducts();

  return products
    .filter(p => p.category === category)
    .map(product => ({
      itemId: product.itemId,
    }));
}

export async function generateProductMetadata(itemId: string): Promise<Metadata> {
  const product = await getProductById(itemId);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: product.name,
    description: `Buy ${product.name} for $${product.price}. Free shipping available.`,
    openGraph: {
      title: `${product.name} | Nice Gadgets`,
      description: `${product.name} - ${product.screen}, ${product.ram} RAM, ${product.capacity}`,
      images: [`/${product.image}`],
    },
  };
}
