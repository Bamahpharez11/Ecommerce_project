export interface Product {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  category: string;
  name: string;
  quality: 'Grade A' | 'Grade B' | 'Grade C';
  quantity: number;
  unit: string;
  pricePerUnit: number;
  location: string;
  availableDate: string;
  description?: string;
  imageUrl?: string;
  status: 'available' | 'reserved' | 'sold';
  createdAt: string;
}

export interface Order {
  id: string;
  productId: string;
  product: Product;
  buyerId: string;
  buyerName: string;
  buyerPhone: string;
  farmerId: string;
  farmerName: string;
  quantity: number;
  totalAmount: number;
  platformFee: number;
  farmerAmount: number;
  status: 'pending' | 'accepted' | 'rejected' | 'in_transit' | 'delivered' | 'completed' | 'disputed';
  paymentStatus: 'pending' | 'escrowed' | 'released' | 'refunded';
  deliveryAddress: string;
  deliveryNotes?: string;
  createdAt: string;
  acceptedAt?: string;
  deliveredAt?: string;
  completedAt?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'order_placed' | 'order_accepted' | 'order_rejected' | 'payment_received' | 'delivery_confirmed' | 'payment_released';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  orderId?: string;
}
