import { Tag, Percent } from 'lucide-react';
import { useDiscounts } from '../hooks/useQueries';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

export default function DiscountsSection() {
  const { data: discounts, isLoading } = useDiscounts();

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 py-12">
        <div className="container mx-auto px-4">
          <Skeleton className="mx-auto mb-8 h-8 w-48" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!discounts || discounts.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-primary/10 to-accent/10 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-3xl font-bold">विशेष ऑफर</h2>
          <p className="text-muted-foreground">आज के सबसे अच्छे डील्स</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {discounts.map((discount) => (
            <Card key={discount.id} className="overflow-hidden border-2 border-primary/20 transition-all hover:border-primary/40 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <Badge variant="secondary" className="text-lg">
                    <Percent className="mr-1 h-4 w-4" />
                    {Number(discount.percentage)}% छूट
                  </Badge>
                  <Tag className="h-8 w-8 text-primary" />
                </div>
                <p className="text-lg font-medium">{discount.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
