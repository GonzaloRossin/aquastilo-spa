import { Button } from "@mui/material";

export default function CategoryButton({ categoryName, onClick, currentCategory }: { categoryName: string, onClick: (category: string) => void, currentCategory: string }) {

  return (
    <Button
      variant="outlined"
      sx={{
        backgroundColor: categoryName === currentCategory ? 'black' : 'white',
        color: categoryName === currentCategory ? 'white' : 'black',
        borderColor: 'black',
        transition: 'all 0.2s',
        borderRadius: '24px',
      }}
      onClick={() => onClick(categoryName)}
    >
      {categoryName}
    </Button>
  );
}
