import Grid from '@mui/material/Grid';
import CategoriesDisplay from '../components/categoriesDisplay';
import ItemsDisplay from '../components/productsDisplay';
import PaginationComponent from '../components/pagination';

export default function CatalogPage() {
  return (
    <Grid container spacing={2} style={{ padding: '20px' }}>
      <Grid size={3}>
        <CategoriesDisplay children={[]} />
      </Grid>
      <Grid size={9}>
        <ItemsDisplay children={[]} />
      </Grid>
      <Grid size={12} style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
        <PaginationComponent />
      </Grid>
    </Grid>
  )
}
