import { Product } from '@/types/Product';
import { SortBy } from '@/types/SortBy';

export type SortType = 'name' | 'price' | 'year';

const sortParamMap: Record<string, SortType> = {
  [SortBy.age]: 'year',
  [SortBy.name]: 'name',
  [SortBy.price]: 'price',
};

export function parseSortParam(param: string | undefined): SortType {
  return (param && sortParamMap[param]) || 'year';
}

/**
 * Sorts products by specified criteria
 * @param products - Array of products to sort
 * @param sortBy - Sort criteria ('name', 'price', 'year')
 * @returns Sorted array of products
 */
export function sortProducts(
  products: Product[],
  sortBy: SortType = 'year',
): Product[] {
  const sorted = [...products];

  switch (sortBy) {
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));

    case 'price':
      return sorted.sort((a, b) => a.price - b.price);

    case 'year':
    default:
      return sorted.sort((a, b) => b.year - a.year);
  }
}

/**
 * Paginates products array
 * @param products - Array of products to paginate
 * @param page - Current page number (1-indexed)
 * @param perPage - Number of items per page (-1 for all items)
 * @returns Paginated array of products
 */
export function paginateProducts(
  products: Product[],
  page: number = 1,
  perPage: number = 16,
): Product[] {
  // Return all items if perPage is -1
  if (perPage === -1) {
    return products;
  }

  // Ensure page is at least 1
  const currentPage = Math.max(1, page);

  const start = (currentPage - 1) * perPage;
  const end = start + perPage;

  return products.slice(start, end);
}

/**
 * Calculates total number of pages
 * @param totalItems - Total number of items
 * @param perPage - Items per page
 * @returns Total number of pages
 */
export function getTotalPages(totalItems: number, perPage: number): number {
  if (perPage === -1) {
    return 1;
  }

  return Math.ceil(totalItems / perPage);
}

/**
 * Generates array of page numbers for pagination UI
 * @param currentPage - Current page number
 * @param totalPages - Total number of pages
 * @param maxVisible - Maximum number of page buttons to show (default: 5)
 * @returns Array of page numbers to display
 */
export function getPaginationRange(
  currentPage: number,
  totalPages: number,
  maxVisible: number = 5,
): number[] {
  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const half = Math.floor(maxVisible / 2);
  let start = currentPage - half;
  let end = currentPage + half;

  // Adjust if at the beginning
  if (start < 1) {
    start = 1;
    end = maxVisible;
  }

  // Adjust if at the end
  if (end > totalPages) {
    end = totalPages;
    start = totalPages - maxVisible + 1;
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

/**
 * Applies both sorting and pagination to products
 * @param products - Array of products
 * @param sortBy - Sort criteria
 * @param page - Current page
 * @param perPage - Items per page
 * @returns Object with sorted & paginated products and pagination info
 */
export function applyFilters(
  products: Product[],
  sortBy: SortType = 'year',
  page: number = 1,
  perPage: number = 16,
) {
  const sorted = sortProducts(products, sortBy);
  const paginated = paginateProducts(sorted, page, perPage);
  const totalPages = getTotalPages(sorted.length, perPage);

  return {
    products: paginated,
    totalItems: sorted.length,
    totalPages,
    currentPage: page,
    perPage,
  };
}
