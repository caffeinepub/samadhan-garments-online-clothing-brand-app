import { useState } from 'react';
import { Star, TrendingUp, AlertCircle, ShoppingCart, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCartStore } from '../lib/cartStore';
import { useProductReviews, useAddReview, useRecommendedProducts } from '../hooks/useQueries';
import { toast } from 'sonner';
import type { Product } from '../backend';

interface ProductDetailDialogProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetailDialog({ product, onClose }: ProductDetailDialogProps) {
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const addItem = useCartStore((state) => state.addItem);
  const { data: reviews } = useProductReviews(product?.id || null);
  const { data: recommendations } = useRecommendedProducts(product?.id || null);
  const addReviewMutation = useAddReview();

  if (!product) return null;

  const averageRating = reviews && reviews.length > 0
    ? reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length
    : 0;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      quantity: 1,
      product,
    });
    toast.success('कार्ट में जोड़ा गया!');
  };

  const handleSubmitReview = async () => {
    if (!reviewerName.trim() || !reviewComment.trim()) {
      toast.error('कृपया सभी फ़ील्ड भरें');
      return;
    }

    try {
      await addReviewMutation.mutateAsync({
        productId: product.id,
        reviewer: reviewerName,
        rating: reviewRating,
        comment: reviewComment,
      });
      toast.success('रिव्यू सबमिट किया गया!');
      setReviewerName('');
      setReviewComment('');
      setReviewRating(5);
    } catch (error) {
      toast.error('रिव्यू सबमिट करने में त्रुटि');
    }
  };

  const imageUrl = product.images[selectedImageIndex]?.getDirectURL() || '/assets/generated/saree-product-1.dim_400x600.jpg';

  return (
    <Dialog open={!!product} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-hidden p-0">
        <ScrollArea className="max-h-[90vh]">
          <div className="p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl">{product.name}</DialogTitle>
            </DialogHeader>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {/* Image Section */}
              <div className="space-y-4">
                <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-muted">
                  <img
                    src={imageUrl}
                    alt={product.name}
                    className="h-full w-full object-cover"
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

                {product.images.length > 1 && (
                  <div className="flex gap-2">
                    {product.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        className={`h-16 w-16 overflow-hidden rounded border-2 transition-all ${
                          selectedImageIndex === index ? 'border-primary' : 'border-transparent'
                        }`}
                      >
                        <img
                          src={product.images[index]?.getDirectURL()}
                          alt={`${product.name} ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Details Section */}
              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-3xl font-bold text-primary">₹{Number(product.price)}</span>
                  </div>
                  {reviews && reviews.length > 0 && (
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.round(averageRating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {averageRating.toFixed(1)} ({reviews.length} रिव्यू)
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-muted-foreground">{product.description}</p>

                <div className="flex items-center gap-2">
                  <img src="/assets/generated/trust-original.dim_80x80.png" alt="Original" className="h-8 w-8" />
                  <img src="/assets/generated/trust-delivery.dim_80x80.png" alt="Delivery" className="h-8 w-8" />
                </div>

                <Button size="lg" className="w-full" onClick={handleAddToCart}>
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  कार्ट में डालें
                </Button>

                <Separator />

                {/* Reviews Section */}
                <div>
                  <h3 className="mb-4 text-lg font-semibold">ग्राहक रिव्यू</h3>
                  
                  {reviews && reviews.length > 0 ? (
                    <div className="mb-6 space-y-4">
                      {reviews.slice(0, 3).map((review, index) => (
                        <div key={index} className="rounded-lg border p-4">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="font-medium">{review.reviewer}</span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-3 w-3 ${
                                    i < Number(review.rating)
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mb-4 text-sm text-muted-foreground">अभी तक कोई रिव्यू नहीं</p>
                  )}

                  {/* Add Review Form */}
                  <div className="space-y-3 rounded-lg border p-4">
                    <h4 className="font-medium">रिव्यू लिखें</h4>
                    <div>
                      <Label htmlFor="reviewer-name">नाम</Label>
                      <Input
                        id="reviewer-name"
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        placeholder="आपका नाम"
                      />
                    </div>
                    <div>
                      <Label>रेटिंग</Label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <button
                            key={rating}
                            onClick={() => setReviewRating(rating)}
                            className="transition-transform hover:scale-110"
                          >
                            <Star
                              className={`h-6 w-6 ${
                                rating <= reviewRating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="review-comment">टिप्पणी</Label>
                      <Textarea
                        id="review-comment"
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="अपना अनुभव साझा करें..."
                        rows={3}
                      />
                    </div>
                    <Button 
                      onClick={handleSubmitReview} 
                      disabled={addReviewMutation.isPending}
                      className="w-full"
                    >
                      {addReviewMutation.isPending ? 'सबमिट हो रहा है...' : 'रिव्यू सबमिट करें'}
                    </Button>
                  </div>
                </div>

                {/* Recommendations */}
                {recommendations && recommendations.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="mb-4 text-lg font-semibold">ग्राहकों ने यह भी खरीदा</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {recommendations.slice(0, 4).map((rec) => (
                          <div key={rec.id} className="cursor-pointer rounded-lg border p-2 transition-shadow hover:shadow-md">
                            <img
                              src={rec.images[0]?.getDirectURL()}
                              alt={rec.name}
                              className="mb-2 aspect-square w-full rounded object-cover"
                            />
                            <p className="text-sm font-medium line-clamp-1">{rec.name}</p>
                            <p className="text-sm font-bold text-primary">₹{Number(rec.price)}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
