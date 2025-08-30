import type { Product } from "../components/productCard";
import { useResource } from "./useResource";

export interface ProductList {
    products: Product[],
    total: number,
    skip: number,
    limit: number
}

export const useProducts = (category: string | null) => {
    const API_URL = 'https://dummyjson.com';
    const { isLoading, data } =  useResource(`${API_URL}/products/category/${category || 'groceries'}`, [category]);
    return { isLoading, data: data ? (data as ProductList) : null };
}