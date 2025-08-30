import { Card, CardContent, CardMedia, Typography } from "@mui/material";

// export interface Product {
//   id: string;
//   name: string;
//   imageUrl: string;
//   description: string;
//   consumerPrice: number;
//   categoryName: string;
// }

export interface Product {
    id: number,
    title: string,
    description: string,
    category: string,
    price: number,
    images: string[]
}

export default function ProductCard({ product }: { product: Product }) {
  return <Card>
    <CardMedia
        sx={{ height: 140 }}
        image={product.images[0]}
        title={product.title}
    />
    <CardContent>
        <Typography gutterBottom variant="h5" component="div">
            {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
            {product.description}
        </Typography>
        <Typography variant="body2" color="text.secondary">
            Price: ${product.price}
        </Typography>
    </CardContent>
  </Card>
}
