import { Star, TrendingUp, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useCartStore } from '../lib/cartStore';
import { useProductReviews } from '../hooks/useQueries';
import type { Product } from '../backend';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { data: reviews } = useProductReviews(product.id);

  const averageRating = reviews && reviews.length > 0
    ? reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length
    : 0;

  const imageUrl = product.images[0]?.getDirectURL() || '/assets/generated/saree-product-1.dim_400x600.jpg';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      productId: product.id,
      quantity: 1,
      product,
    });
  };

  return (
    <Card 
      className="group cursor-pointer overflow-hidden transition-all hover:shadow-lg"
      onClick={onClick}
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2 flex flex-col gap-2">
          {product.isBestSeller && (
            <Badge className="bg-primary/90 backdrop-blur">
              <TrendingUp className="mr-1 h-3 w-3" />
              बेस्ट सेलर
            </Badge>
          )}
          {product.isLimitedStock && (
            <Badge variant="destructive" className="backdrop-blur">
              <AlertCircle className="mr-1 h-3 w-3" />
              सीमित स्टॉक
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="mb-1 font-semibold line-clamp-1">{product.name}</h3>
        <p className="mb-2 text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>

        {reviews && reviews.length > 0 && (
          <div className="mb-2 flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{averageRating.toFixed(1)}</span>
            <span className="text-xs text-muted-foreground">({reviews.length})</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">₹{Number(product.price)}</span>
          <Button size="sm" onClick={handleAddToCart}>
            कार्ट में डालें
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
