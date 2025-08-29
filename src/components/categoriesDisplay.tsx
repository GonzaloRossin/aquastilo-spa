import { Paper } from "@mui/material";

export default function CategoriesDisplay({children}: {children: React.ReactNode[]}) {
    const [categoryList] = children;
  return (
    <Paper elevation={3} style={
        { 
            padding: '5px',
            textAlign: 'center'
        }
    }>
      <h2>Categories</h2>
      <ul >
        {categoryList}
      </ul>
    </Paper>
  )
}
