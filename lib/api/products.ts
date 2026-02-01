import { Product } from '@/types/Product';
import { ProductData } from '@/types/ProductData';
import fs from 'fs/promises';
import path from 'path';

/**
 * Reads JSON file from public/api directory
 * Uses fs for build-time access, works without running server
 */
async function readJsonFile<T>(filename: string): Promise<T> {
  const filePath = path.join(process.cwd(), 'public', 'api', filename);

  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error(`Failed to read ${filename}:`, error);
    throw new Error(`Failed to read ${filename}`);
  }
}

/**
 * Fetches all products from products.json
 * Reads directly from filesystem for optimal performance
 * Note: ISR is controlled at page level with `export const revalidate = 3600`
 */
export async function getProducts(): Promise<Product[]> {
  return readJsonFile<Product[]>('products.json');
}

/**
 * Filters products by category
 */
export async function getProductsByCategory(
  category: string,
): Promise<Product[]> {
  const products = await getProducts();

  return products.filter((p) => p.category === category);
}

/**
 * Finds a product by itemId
 * Returns null if not found
 */
export async function getProductById(
  itemId: string,
): Promise<Product | null> {
  const products = await getProducts();

  return products.find((p) => p.itemId === itemId) || null;
}

/**
 * Fetches detailed product data from category-specific JSON files
 * (phones.json, tablets.json, accessories.json)
 * Returns null if product or details not found
 */
export async function getProductDetails(
  itemId: string,
): Promise<ProductData | null> {
  // First, get the basic product to determine category
  const product = await getProductById(itemId);

  if (!product) {
    return null;
  }

  try {
    const data = await readJsonFile<ProductData[]>(
      `${product.category}.json`,
    );

    // ProductData uses 'id' field, not 'itemId'
    return data.find((p) => p.id === itemId) || null;
  } catch (error) {
    console.error(`Failed to read ${product.category}.json:`, error);
    return null;
  }
}

/**
 * Gets all products for a specific category with detailed information
 * Useful for static generation of category pages
 */
export async function getAllProductIds(): Promise<string[]> {
  const products = await getProducts();

  return products.map((p) => p.itemId);
}

/**
 * Gets all product IDs grouped by category
 * Useful for generateStaticParams in Next.js
 */
export async function getAllProductIdsByCategory(): Promise<
  Record<string, string[]>
> {
  const products = await getProducts();

  const grouped = products.reduce(
    (acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = [];
      }

      acc[product.category].push(product.itemId);

      return acc;
    },
    {} as Record<string, string[]>,
  );

  return grouped;
}

/**
 * Gets products suggested for a product (excluding current product)
 */
export async function getSuggestedProducts(
  excludeId: string,
  limit: number = 10,
): Promise<Product[]> {
  const products = await getProducts();

  return products.filter((p) => p.itemId !== excludeId).slice(0, limit);
}

/**
 * Gets newest products sorted by year
 */
export async function getNewProducts(limit: number = 20): Promise<Product[]> {
  const products = await getProducts();

  return products.sort((a, b) => b.year - a.year).slice(0, limit);
}

/**
 * Gets products with hot prices (biggest discounts)
 */
export async function getHotPriceProducts(
  limit: number = 20,
): Promise<Product[]> {
  const products = await getProducts();

  return products
    .filter((p) => p.fullPrice - p.price > 50)
    .sort((a, b) => b.fullPrice - b.price - (a.fullPrice - a.price))
    .slice(0, limit);
}
