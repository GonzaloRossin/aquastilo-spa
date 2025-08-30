import { Grid } from "@mui/material";

export default function GridItemsDisplay(
    {
        items,
        gridSize,
        resourceName,
        itemComponent: ItemComponent
    }
) {
  return (
    <Grid container spacing={2}>
      {items.map((item, index: number) => (
        <Grid size={gridSize} key={index}>
          <ItemComponent key={index} {...{ [resourceName]: item }} />
        </Grid>
      ))}
    </Grid>
  );
}
