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
    images: string[],
    thumbnail: string
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card sx={{ 
      width: 280, 
      borderRadius: 3, 
      height: 420, 
      display: 'flex', 
      flexDirection: 'column',
      transition: 'all 0.3s ease-in-out',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
      },
      cursor: 'pointer'
    }}>
      <CardMedia
        sx={{ height: 200, objectFit: 'cover' }}
        image={product.thumbnail}
        title={product.title}
      />
      <CardContent sx={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'space-between',
        padding: '16px'
      }}>
        <div style={{ flexGrow: 1 }}>
          <Typography 
            variant="body1" 
            component="h3" 
            sx={{ 
              fontWeight: 500,
              lineHeight: 1.3,
              height: '2.6em',
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              marginBottom: 0.5
            }}
          >
            {product.title}
          </Typography>
          <Typography 
            variant="caption" 
            color="text.secondary" 
            sx={{ 
              fontSize: '0.75rem',
              marginBottom: 2
            }}
          >
            ID: {product.id}
          </Typography>
          <Typography 
            variant="body2" 
            color="text.secondary" 
            sx={{ 
              fontSize: '0.875rem',
              lineHeight: 1.4,
              height: '4.2em',
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              marginBottom: 1
            }}
          >
            {product.description}
          </Typography>
        </div>
        <div style={{ marginTop: 'auto' }}>
          <Typography 
            variant="h6" 
            color="primary" 
            sx={{ 
              fontWeight: 600,
              fontSize: '1.25rem'
            }}
          >
            ${product.price}
          </Typography>
        </div>
      </CardContent>
    </Card>
  );
}