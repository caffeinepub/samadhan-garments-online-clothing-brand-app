import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCartStore } from '../lib/cartStore';
import { useCalculateTotal } from '../hooks/useQueries';
import { toast } from 'sonner';
import type { CartItem } from '../backend';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, updateQuantity, removeItem, clearCart } = useCartStore();
  
  const cartItems: CartItem[] = items.map(item => ({
    productId: item.productId,
    quantity: BigInt(item.quantity),
  }));
  
  const { data: total } = useCalculateTotal(cartItems);

  const handleCheckout = () => {
    toast.success('चेकआउट सफल! (सिम्युलेटेड)');
    clearCart();
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            आपका कार्ट ({items.length})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <ShoppingBag className="mb-4 h-16 w-16 text-muted-foreground" />
            <p className="text-lg font-medium">आपका कार्ट खाली है</p>
            <p className="text-sm text-muted-foreground">खरीदारी शुरू करें!</p>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 pr-4">
              <div className="space-y-4">
                {items.map((item) => {
                  const imageUrl = item.product.images[0]?.getDirectURL();
                  return (
                    <div key={item.productId} className="flex gap-4 rounded-lg border p-3">
                      <img
                        src={imageUrl}
                        alt={item.product.name}
                        className="h-20 w-20 rounded object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <h4 className="font-medium line-clamp-1">{item.product.name}</h4>
                          <p className="text-sm font-bold text-primary">₹{Number(item.product.price)}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-7 w-7"
                              onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-7 w-7"
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 text-destructive"
                            onClick={() => removeItem(item.productId)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            <div className="space-y-4">
              <Separator />
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">सबटोटल</span>
                  <span className="font-medium">₹{total ? Number(total) : 0}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>कुल</span>
                  <span className="text-primary">₹{total ? Number(total) : 0}</span>
                </div>
              </div>
              <SheetFooter>
                <Button className="w-full" size="lg" onClick={handleCheckout}>
                  चेकआउट करें
                </Button>
              </SheetFooter>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
