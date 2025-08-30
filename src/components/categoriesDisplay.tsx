import { Button, Paper, Skeleton, Stack } from "@mui/material";
import CategoryButton from "./categoryButton";

export default function CategoriesDisplay({categories, currentCategory, isLoading, onCategoryChange}: {categories: string[] | null, currentCategory: string, isLoading: boolean, onCategoryChange: (category: string) => void}) {
  return (
    <Paper elevation={3} style={
        { 
            padding: '5px',
            textAlign: 'center'
        }
    }>
      <h2>Categories</h2>
      {isLoading || !categories ? (
        <Skeleton variant="rounded" width={210} height={60} />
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
    </Paper>
  )
}
