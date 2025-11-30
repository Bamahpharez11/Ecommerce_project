import { Order } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Phone, MapPin, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/components/ui/use-toast';
import { getStoredOrders, setStoredOrders } from '@/lib/mockData';

interface BuyerOrdersProps {
  orders: Order[];
  onUpdate: () => void;
}

export default function BuyerOrders({ orders, onUpdate }: BuyerOrdersProps) {
  const { toast } = useToast();

  const handleConfirmDelivery = (orderId: string) => {
    const allOrders = getStoredOrders();
    const orderIndex = allOrders.findIndex(o => o.id === orderId);
    
    if (orderIndex !== -1) {
      allOrders[orderIndex].status = 'completed';
      allOrders[orderIndex].paymentStatus = 'released';
      allOrders[orderIndex].completedAt = new Date().toISOString();
      setStoredOrders(allOrders);
      
      toast({
        title: 'Delivery confirmed!',
        description: 'Payment has been released to the farmer.',
      });
      
      onUpdate();
    }
  };

  const handleRaiseDispute = (orderId: string) => {
    const allOrders = getStoredOrders();
    const orderIndex = allOrders.findIndex(o => o.id === orderId);
    
    if (orderIndex !== -1) {
      allOrders[orderIndex].status = 'disputed';
      setStoredOrders(allOrders);
      
      toast({
        title: 'Dispute raised',
        description: 'Admin will review your case. Payment remains in escrow.',
      });
      
      onUpdate();
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'accepted': return 'bg-blue-500';
      case 'in_transit': return 'bg-purple-500';
      case 'delivered': return 'bg-orange-500';
      case 'completed': return 'bg-green-500';
      case 'rejected': return 'bg-red-500';
      case 'disputed': return 'bg-red-600';
      default: return 'bg-gray-500';
    }
  };

  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h3>
          <p className="text-gray-600">Browse the marketplace to place your first order</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Card key={order.id} className="overflow-hidden">
          <CardHeader className="bg-gray-50">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">Order #{order.id.slice(0, 8)}</CardTitle>
                <CardDescription>
                  {format(new Date(order.createdAt), 'MMM dd, yyyy HH:mm')}
                </CardDescription>
              </div>
              <Badge className={getStatusColor(order.status)}>
                {order.status.replace('_', ' ')}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Product Info */}
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">Product Details</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-600">Product:</span> <span className="font-medium">{order.product.name}</span></p>
                  <p><span className="text-gray-600">Category:</span> <span className="font-medium">{order.product.category}</span></p>
                  <p><span className="text-gray-600">Quality:</span> <span className="font-medium">{order.product.quality}</span></p>
                  <p><span className="text-gray-600">Quantity:</span> <span className="font-medium">{order.quantity} {order.product.unit}</span></p>
                  <p><span className="text-gray-600">Total Amount:</span> <span className="font-medium text-green-600">GH₵ {order.totalAmount.toFixed(2)}</span></p>
                </div>
              </div>

              {/* Farmer Info */}
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">Farmer Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{order.farmerName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{order.product.farmerPhone}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                    <span>{order.product.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <h5 className="text-sm font-semibold text-gray-900 mb-1">Delivery Address</h5>
              <p className="text-sm text-gray-600">{order.deliveryAddress}</p>
              {order.deliveryNotes && (
                <p className="text-sm text-gray-500 italic mt-1">Note: {order.deliveryNotes}</p>
              )}
            </div>

            {/* Payment Status */}
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-blue-900">
                  Payment Status: {
                    order.paymentStatus === 'escrowed' ? 'Held in Escrow (Secure)' :
                    order.paymentStatus === 'released' ? 'Released to Farmer' :
                    order.paymentStatus === 'refunded' ? 'Refunded to You' :
                    order.paymentStatus
                  }
                </span>
              </div>
            </div>

            {/* Status Messages */}
            {order.status === 'pending' && (
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
                <p className="text-sm text-yellow-900">
                  Waiting for farmer to accept your order. You'll be notified once accepted.
                </p>
              </div>
            )}

            {order.status === 'accepted' && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
                <p className="text-sm text-blue-900">
                  Order accepted! The farmer will coordinate delivery with you.
                </p>
              </div>
            )}

            {order.status === 'delivered' && (
              <div className="mt-6 space-y-3">
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg text-center">
                  <p className="text-sm text-orange-900 mb-3">
                    Farmer has marked this order as delivered. Please confirm once you receive the product.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button 
                    onClick={() => handleConfirmDelivery(order.id)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Confirm Delivery
                  </Button>
                  <Button 
                    onClick={() => handleRaiseDispute(order.id)}
                    variant="outline"
                    className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Raise Dispute
                  </Button>
                </div>
              </div>
            )}

            {order.status === 'completed' && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                <p className="text-sm text-green-900 font-medium">
                  ✓ Order completed successfully! Payment of GH₵ {order.totalAmount.toFixed(2)} has been released to the farmer.
                </p>
              </div>
            )}

            {order.status === 'rejected' && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-center">
                <p className="text-sm text-red-900">
                  Order was rejected by the farmer. Your payment has been refunded.
                </p>
              </div>
            )}

            {order.status === 'disputed' && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-center">
                <p className="text-sm text-red-900">
                  Dispute raised. Admin is reviewing your case. Payment remains in escrow.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
