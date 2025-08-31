import { Grid } from "@mui/material";

export default function GridItemsDisplay(
    {
        items,
        resourceName,
        itemComponent: ItemComponent
    }: {
        items: any[],
        resourceName: string,
        itemComponent: React.ElementType
    }
) {
  

  return (
    <Grid container spacing={4} paddingX={2}>
      {items.map((item: any, index: number) => (
          <ItemComponent key={index} {...{ [resourceName]: item }} />
      ))}
    </Grid>
  );
}
