import { Grid } from "@mui/material";

export default function ItemsDisplay({children}: {children: React.ReactNode[]}) {
  return (
    <Grid container spacing={2}>
      {children.map((child, index) => (
        <Grid size={4} key={index}>
          {child}
        </Grid>
      ))}
    </Grid>
  );
}
