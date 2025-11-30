import { Order } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Phone, MapPin, CheckCircle, XCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/components/ui/use-toast';
import { getStoredOrders, setStoredOrders, restoreProductQuantity } from '@/lib/mockData';

interface FarmerOrdersProps {
  orders: Order[];
  onUpdate: () => void;
}

export default function FarmerOrders({ orders, onUpdate }: FarmerOrdersProps) {
  const { toast } = useToast();

  const handleAcceptOrder = (orderId: string) => {
    const allOrders = getStoredOrders();
    const orderIndex = allOrders.findIndex(o => o.id === orderId);
    
    if (orderIndex !== -1) {
      allOrders[orderIndex].status = 'accepted';
      allOrders[orderIndex].acceptedAt = new Date().toISOString();
      setStoredOrders(allOrders);
      
      toast({
        title: 'Order accepted!',
        description: 'The buyer has been notified. Coordinate delivery.',
      });
      
      onUpdate();
    }
  };

  const handleRejectOrder = (orderId: string) => {
    const allOrders = getStoredOrders();
    const orderIndex = allOrders.findIndex(o => o.id === orderId);
    
    if (orderIndex !== -1) {
      const order = allOrders[orderIndex];
      
      // Restore product quantity
      restoreProductQuantity(order.productId, order.quantity);
      
      allOrders[orderIndex].status = 'rejected';
      allOrders[orderIndex].paymentStatus = 'refunded';
      setStoredOrders(allOrders);
      
      toast({
        title: 'Order rejected',
        description: 'The buyer will be refunded from escrow.',
      });
      
      onUpdate();
    }
  };

  const handleConfirmDelivery = (orderId: string) => {
    const allOrders = getStoredOrders();
    const orderIndex = allOrders.findIndex(o => o.id === orderId);
    
    if (orderIndex !== -1) {
      allOrders[orderIndex].status = 'delivered';
      allOrders[orderIndex].deliveredAt = new Date().toISOString();
      setStoredOrders(allOrders);
      
      toast({
        title: 'Delivery confirmed!',
        description: 'Waiting for buyer confirmation to release payment.',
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
          <p className="text-gray-600">Orders from buyers will appear here</p>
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
                  <p><span className="text-gray-600">Quantity:</span> <span className="font-medium">{order.quantity} {order.product.unit}</span></p>
                  <p><span className="text-gray-600">Total Amount:</span> <span className="font-medium text-green-600">GH₵ {order.totalAmount.toFixed(2)}</span></p>
                  <p><span className="text-gray-600">Your Earnings:</span> <span className="font-medium text-green-700">GH₵ {order.farmerAmount.toFixed(2)}</span></p>
                  <p className="text-xs text-gray-500">Platform fee: GH₵ {order.platformFee.toFixed(2)} (3%)</p>
                </div>
              </div>

              {/* Buyer Info */}
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">Buyer Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{order.buyerName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{order.buyerPhone}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                    <span>{order.deliveryAddress}</span>
                  </div>
                  {order.deliveryNotes && (
                    <p className="text-gray-600 italic">Note: {order.deliveryNotes}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Status */}
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-blue-900">
                  Payment Status: {order.paymentStatus === 'escrowed' ? 'Held in Escrow (Secure)' : order.paymentStatus}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            {order.status === 'pending' && (
              <div className="flex gap-3 mt-6">
                <Button 
                  onClick={() => handleAcceptOrder(order.id)}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Accept Order
                </Button>
                <Button 
                  onClick={() => handleRejectOrder(order.id)}
                  variant="outline"
                  className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject
                </Button>
              </div>
            )}

            {order.status === 'accepted' && (
              <div className="mt-6">
                <Button 
                  onClick={() => handleConfirmDelivery(order.id)}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Confirm Delivery Complete
                </Button>
              </div>
            )}

            {order.status === 'delivered' && (
              <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg text-center">
                <p className="text-sm text-orange-900">
                  Waiting for buyer to confirm delivery. Payment will be released once confirmed.
                </p>
              </div>
            )}

            {order.status === 'completed' && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                <p className="text-sm text-green-900 font-medium">
                  ✓ Order completed! Payment of GH₵ {order.farmerAmount.toFixed(2)} has been released.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
