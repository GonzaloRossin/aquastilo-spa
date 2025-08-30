import { Grid } from "@mui/material";

export default function GridItemsDisplay(
    {
        items,
        gridSize,
        resourceName,
        itemComponent: ItemComponent
    }: {
        items: any[],
        gridSize: number,
        resourceName: string,
        itemComponent: React.ElementType
    }
) {
  

  return (
    <Grid container spacing={2}>
      {items.map((item: any, index: number) => (
        <Grid size={gridSize} key={index}>
          <ItemComponent key={index} {...{ [resourceName]: item }} />
        </Grid>
      ))}
    </Grid>
  );
}
