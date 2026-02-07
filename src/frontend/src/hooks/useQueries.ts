import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Product, Review, Discount, CartItem } from '../backend';
import { Category } from '../backend';

export function useProducts(category?: Category | 'all') {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products', category],
    queryFn: async () => {
      if (!actor) return [];
      
      if (category === 'all' || !category) {
        const [mens, womens, unisex] = await Promise.all([
          actor.getProductsByCategory(Category.mens),
          actor.getProductsByCategory(Category.womens),
          actor.getProductsByCategory(Category.unisex),
        ]);
        return [...mens, ...womens, ...unisex];
      }
      
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(id: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Product | null>({
    queryKey: ['product', id],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getProduct(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useProductReviews(productId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Review[]>({
    queryKey: ['reviews', productId],
    queryFn: async () => {
      if (!actor || !productId) return [];
      return actor.getProductReviews(productId);
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}

export function useAddReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, reviewer, rating, comment }: { 
      productId: string; 
      reviewer: string; 
      rating: number; 
      comment: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addReview(productId, reviewer, BigInt(rating), comment);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['reviews', variables.productId] });
    },
  });
}

export function useDiscounts() {
  const { actor, isFetching } = useActor();

  return useQuery<Discount[]>({
    queryKey: ['discounts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveDiscounts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecommendedProducts(productId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['recommendations', productId],
    queryFn: async () => {
      if (!actor || !productId) return [];
      const products = await actor.getRecommendedProducts(productId);
      return products.slice(0, 4);
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}

export function useCalculateTotal(cart: CartItem[]) {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['cart-total', cart],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.calculateTotal(cart);
    },
    enabled: !!actor && !isFetching && cart.length > 0,
  });
}
