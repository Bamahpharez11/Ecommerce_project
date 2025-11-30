import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { getStoredOrders, setStoredOrders, updateProductQuantity } from '@/lib/mockData';
import { Product, Order } from '@/types';
import { Loader2, CreditCard, Shield } from 'lucide-react';

interface OrderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product;
  onSuccess: () => void;
}

const mobileMoneyProviders = ['MTN Mobile Money', 'Vodafone Cash', 'AirtelTigo Money'];

export default function OrderDialog({ open, onOpenChange, product, onSuccess }: OrderDialogProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'order' | 'payment'>('order');

  const [formData, setFormData] = useState({
    quantity: '',
    deliveryAddress: '',
    deliveryNotes: '',
    paymentProvider: '',
    phoneNumber: '',
  });

  const totalAmount = parseFloat(formData.quantity || '0') * product.pricePerUnit;
  const platformFee = totalAmount * 0.03;
  const farmerAmount = totalAmount - platformFee;

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const quantity = parseFloat(formData.quantity);
    if (quantity > product.quantity) {
      toast({
        title: 'Invalid quantity',
        description: `Only ${product.quantity} ${product.unit} available`,
        variant: 'destructive',
      });
      return;
    }

    setStep('payment');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      const orders = getStoredOrders();
      
      const newOrder: Order = {
        id: Math.random().toString(36).substr(2, 9),
        productId: product.id,
        product: product,
        buyerId: user!.id,
        buyerName: user!.name,
        buyerPhone: user!.phone,
        farmerId: product.farmerId,
        farmerName: product.farmerName,
        quantity: parseFloat(formData.quantity),
        totalAmount,
        platformFee,
        farmerAmount,
        status: 'pending',
        paymentStatus: 'escrowed',
        deliveryAddress: formData.deliveryAddress,
        deliveryNotes: formData.deliveryNotes,
        createdAt: new Date().toISOString(),
      };

      orders.push(newOrder);
      setStoredOrders(orders);

      // Update product quantity
      updateProductQuantity(product.id, parseFloat(formData.quantity));

      toast({
        title: 'Order placed successfully!',
        description: 'Payment held in escrow. Farmer has been notified.',
      });

      // Reset form
      setFormData({
        quantity: '',
        deliveryAddress: '',
        deliveryNotes: '',
        paymentProvider: '',
        phoneNumber: '',
      });
      setStep('order');

      onSuccess();
      onOpenChange(false);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to place order. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        {step === 'order' ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">Place Order</DialogTitle>
              <DialogDescription>
                Order {product.name} from {product.farmerName}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleOrderSubmit} className="space-y-4">
              {/* Product Summary */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-gray-900">{product.name}</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <p className="text-gray-600">Price per {product.unit}:</p>
                  <p className="font-medium">GH₵ {product.pricePerUnit.toFixed(2)}</p>
                  <p className="text-gray-600">Available:</p>
                  <p className="font-medium">{product.quantity} {product.unit}</p>
                  <p className="text-gray-600">Quality:</p>
                  <p className="font-medium">{product.quality}</p>
                  <p className="text-gray-600">Location:</p>
                  <p className="font-medium">{product.location}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity ({product.unit}) *</Label>
                <Input
                  id="quantity"
                  type="number"
                  step="0.01"
                  max={product.quantity}
                  placeholder={`Max: ${product.quantity}`}
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                />
              </div>

              {formData.quantity && (
                <div className="bg-green-50 p-4 rounded-lg space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">GH₵ {totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-green-700">
                    <span>Total Amount:</span>
                    <span>GH₵ {totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="deliveryAddress">Delivery Address *</Label>
                <Textarea
                  id="deliveryAddress"
                  placeholder="Enter your delivery address"
                  value={formData.deliveryAddress}
                  onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                  required
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deliveryNotes">Delivery Notes (Optional)</Label>
                <Textarea
                  id="deliveryNotes"
                  placeholder="Any special instructions for delivery"
                  value={formData.deliveryNotes}
                  onChange={(e) => setFormData({ ...formData, deliveryNotes: e.target.value })}
                  rows={2}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  disabled={!formData.quantity || !formData.deliveryAddress}
                >
                  Continue to Payment
                </Button>
              </div>
            </form>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl flex items-center gap-2">
                <CreditCard className="w-6 h-6" />
                Secure Payment
              </DialogTitle>
              <DialogDescription>
                Your payment will be held in escrow until delivery is confirmed
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              {/* Order Summary */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-gray-900">Order Summary</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Product:</span>
                    <span className="font-medium">{product.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Quantity:</span>
                    <span className="font-medium">{formData.quantity} {product.unit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price per unit:</span>
                    <span className="font-medium">GH₵ {product.pricePerUnit.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 mt-2 flex justify-between font-bold text-base">
                    <span>Total:</span>
                    <span className="text-green-600">GH₵ {totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Escrow Notice */}
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg flex gap-3">
                <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-semibold mb-1">Secure Escrow Protection</p>
                  <p>Your payment will be held safely until you confirm delivery. The farmer will only receive payment after you approve.</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="provider">Mobile Money Provider *</Label>
                <Select value={formData.paymentProvider} onValueChange={(v) => setFormData({ ...formData, paymentProvider: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select provider" />
                  </SelectTrigger>
                  <SelectContent>
                    {mobileMoneyProviders.map(provider => (
                      <SelectItem key={provider} value={provider}>{provider}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Mobile Money Number *</Label>
                <Input
                  id="phoneNumber"
                  type="tel"
                  placeholder="+233 XX XXX XXXX"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep('order')}
                  className="flex-1"
                  disabled={loading}
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  disabled={loading || !formData.paymentProvider || !formData.phoneNumber}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4 mr-2" />
                      Pay GH₵ {totalAmount.toFixed(2)}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
