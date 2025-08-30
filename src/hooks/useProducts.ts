import type { Product } from "../components/productCard";
import { useResource } from "./useResource";

export interface ProductList {
    products: Product[],
    total: number,
    skip: number,
    limit: number
}

export const useProducts = (
    category: string | null,
    limit: number | null,
    skip: number | null
) => {
    const API_URL = 'https://dummyjson.com';
    const { isLoading, data } =  useResource(`${API_URL}/products/category/${category || 'groceries'}?limit=${limit || 2}&skip=${skip || 0}`, [category, limit, skip]);
    return { isLoading, data: data ? (data as ProductList) : null };
}