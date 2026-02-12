import { getProductsByCategory } from '@/lib/api/products';
import { sortProducts, paginateProducts, getTotalPages, parseSortParam } from '@/lib/api/filters';

type CatalogParams = {
  sort?: string;
  perPage?: string;
  page?: string;
};

export async function getCatalogData(category: string, params: CatalogParams) {
  const products = await getProductsByCategory(category);

  const sort = parseSortParam(params.sort);
  const perPage = params.perPage
    ? (Number.isNaN(Number(params.perPage)) ? -1 : Number(params.perPage))
    : 16;
  const currentPage = Number(params.page) || 1;

  const sortedProducts = sortProducts(products, sort);
  const paginatedProducts = paginateProducts(sortedProducts, currentPage, perPage);
  const totalPages = getTotalPages(products.length, perPage);

  return {
    totalCount: products.length,
    products: paginatedProducts,
    currentPage,
    totalPages,
  };
}
