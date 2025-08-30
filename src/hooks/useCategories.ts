import { useResource } from "./useResource";



export const useCategories = () => {
    const API_URL = 'https://dummyjson.com';
    const { isLoading, data } = useResource(`${API_URL}/products/category-list`, []);
    return { isLoading, data: data ? (data as string[]) : null };
}     