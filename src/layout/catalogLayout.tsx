import Grid from '@mui/material/Grid';
import CategoriesDisplay from '../components/categoriesDisplay';
import PaginationComponent from '../components/pagination';
import ProductCard from '../components/productCard';
import { useCategories } from '../hooks/useCategories';
import { useProducts } from '../hooks/useProducts';
import GridItemsDisplay from '../components/productsDisplay';
import { Skeleton } from '@mui/material';
import { useState } from 'react';

export default function CatalogPage() {
    const ITEMS_PER_PAGE = 10;
    const { isLoading, data: categories } = useCategories();
    const [skip, setSkip] = useState<number>(0);
    const [actualCategory, setActualCategory] = useState<string>('beauty');
    const { isLoading: isLoadingProducts, data: products } = useProducts(actualCategory, 10, skip);

    const changeCategory = (category: string) => {
        setActualCategory(category);
    }

    const handlePageChange = (newSkip: number) => {
        setSkip(newSkip);
    }

  return (
    <Grid container spacing={2} style={{ padding: '20px' }}>
      <Grid size={3}>
        <CategoriesDisplay
            categories={categories}
            currentCategory={actualCategory} 
            isLoading={isLoading} 
            onCategoryChange={changeCategory} 
        />
      </Grid>
      <Grid size={9}>
        {isLoadingProducts ? (
          <Skeleton variant="rounded" width={210} height={60} />
        ) : (
          <GridItemsDisplay gridSize={3} resourceName="product" itemComponent={ProductCard} items={products?.products || []} />
        )}
      </Grid>
      <Grid size={12} style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
        <PaginationComponent
          totalItems={products?.total || 0}
          onSetSkip={handlePageChange}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      </Grid>
    </Grid>
  )
}
