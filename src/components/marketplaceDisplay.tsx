import Grid from '@mui/material/Grid';

export default function MarketplaceDisplay({children}: {children: React.ReactNode[]}) {
    const [categoriesDisplay, itemsDisplay, pagination] = children;
  return (
    <Grid container spacing={2}>
      <Grid size={3}>
        {categoriesDisplay}
      </Grid>
      <Grid size={9}>
        {itemsDisplay}
      </Grid>
      <Grid size={12}>
        {pagination}
      </Grid>
    </Grid>
  )
}
