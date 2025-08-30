import { Paper, Skeleton } from "@mui/material";

export default function CategoriesDisplay({categories, isLoading}: {categories: string[] | null, isLoading: boolean}) {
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
        <ul>
          {categories.map((category) => (
            <li key={category}>{category}</li>
          ))}
        </ul>
      )}
    </Paper>
  )
}
