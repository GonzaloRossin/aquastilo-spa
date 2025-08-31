import Grid from '@mui/material/Grid';
import CategoriesDisplay from '../components/categoriesDisplay';
import PaginationComponent from '../components/pagination';
import ProductCard from '../components/productCard';
import { useCategories } from '../hooks/useCategories';
import { useProducts } from '../hooks/useProducts';
import GridItemsDisplay from '../components/productsDisplay';
import { CircularProgress } from '@mui/material';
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
    <Grid container spacing={2}>
      <Grid size={3} style={{ height: '100%', position: 'sticky', top: 0 }}>
        <CategoriesDisplay
            categories={categories}
            currentCategory={actualCategory} 
            isLoading={isLoading} 
            onCategoryChange={changeCategory} 
        />
      </Grid>
      <Grid container size={9} paddingY={2}>
        {isLoadingProducts ? (
          <CircularProgress  size={90} sx={{ display: 'flex', justifySelf: 'center', alignSelf: 'center' }}/>
        ) : (
          <GridItemsDisplay resourceName="product" itemComponent={ProductCard} items={products?.products || []} />
        )}
        <Grid size={12} display="flex" justifyContent="center" marginTop={4}>
          <PaginationComponent
            totalItems={products?.total || 0}
            onSetSkip={handlePageChange}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        </Grid>
      </Grid>
    </Grid>
  )
}
