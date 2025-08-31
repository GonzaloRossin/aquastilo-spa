import { Box, Skeleton, Stack, Typography } from "@mui/material";
import CategoryButton from "./categoryButton";

export default function CategoriesDisplay({categories, currentCategory, isLoading, onCategoryChange}: {categories: string[] | null, currentCategory: string, isLoading: boolean, onCategoryChange: (category: string) => void}) {
  return (
    <Box sx={{
      padding: '20px',
      textAlign: 'center',
      height: '100%',
      borderTopRightRadius: '8px',
      borderBottomRightRadius: '8px',
      backgroundColor: '#f5f5f5',
      border: '1px solid #e0e0e0'
    }}>
      <Typography variant="h5" component="h2" sx={{ marginBottom: 2, fontWeight: 600, color: '#333' }}>
        Categories
      </Typography>
      {isLoading || !categories ? (
        <Skeleton variant="rounded" width={210} height={60}/>
      ) : (
        <Stack spacing={1}>
          {categories.map((category) => (
            <CategoryButton 
              key={category}
              categoryName={category}
              onClick={onCategoryChange}
              currentCategory={currentCategory}
            />
          ))}
        </Stack>
      )}
    </Box>
  )
}
