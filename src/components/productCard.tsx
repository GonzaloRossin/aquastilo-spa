import { Card, CardContent, CardMedia, Typography } from "@mui/material";

export interface Product {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
  consumerPrice: number;
  categoryName: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return <Card>
    <CardMedia
        sx={{ height: 140 }}
        image={product.imageUrl}
        title={product.name}
    />
    <CardContent>
        <Typography gutterBottom variant="h5" component="div">
            {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
            {product.description}
        </Typography>
        <Typography variant="body2" color="text.secondary">
            Price: ${product.consumerPrice}
        </Typography>
    </CardContent>
  </Card>
}
