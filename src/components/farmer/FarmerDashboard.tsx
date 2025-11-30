import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sprout, Package, ShoppingCart, DollarSign, Plus, LogOut, Bell } from 'lucide-react';
import { Product, Order } from '@/types';
import { getStoredProducts, getStoredOrders } from '@/lib/mockData';
import ProductListingDialog from './ProductListingDialog';
import FarmerProducts from './FarmerProducts';
import FarmerOrders from './FarmerOrders';

export default function FarmerDashboard() {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [listingDialogOpen, setListingDialogOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = () => {
    const allProducts = getStoredProducts();
    const allOrders = getStoredOrders();
    
    setProducts(allProducts.filter(p => p.farmerId === user?.id));
    setOrders(allOrders.filter(o => o.farmerId === user?.id));
  };

  const stats = {
    totalProducts: products.length,
    activeListings: products.filter(p => p.status === 'available').length,
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    totalRevenue: orders
      .filter(o => o.status === 'completed')
      .reduce((sum, o) => sum + o.farmerAmount, 0),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">AkoFresh Market</h1>
                <p className="text-sm text-gray-600">Farmer Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                {stats.pendingOrders > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {stats.pendingOrders}
                  </span>
                )}
              </Button>
              <Button variant="outline" onClick={logout} className="gap-2">
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-gray-600">
            Manage your products and orders from your dashboard
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <CardDescription>Total Products</CardDescription>
              <CardTitle className="text-3xl">{stats.totalProducts}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Package className="w-4 h-4" />
                <span>{stats.activeListings} active</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <CardDescription>Total Orders</CardDescription>
              <CardTitle className="text-3xl">{stats.totalOrders}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <ShoppingCart className="w-4 h-4" />
                <span>{stats.pendingOrders} pending</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-3">
              <CardDescription>Total Revenue</CardDescription>
              <CardTitle className="text-3xl">GH₵ {stats.totalRevenue.toFixed(2)}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-purple-600">
                <DollarSign className="w-4 h-4" />
                <span>After platform fees</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500 bg-gradient-to-br from-orange-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription>Quick Action</CardDescription>
              <CardTitle className="text-lg">List New Product</CardTitle>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => setListingDialogOpen(true)}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="bg-white border">
            <TabsTrigger value="products" className="gap-2">
              <Package className="w-4 h-4" />
              My Products
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <ShoppingCart className="w-4 h-4" />
              Orders
              {stats.pendingOrders > 0 && (
                <span className="ml-1 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                  {stats.pendingOrders}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <FarmerProducts products={products} onUpdate={loadData} />
          </TabsContent>

          <TabsContent value="orders">
            <FarmerOrders orders={orders} onUpdate={loadData} />
          </TabsContent>
        </Tabs>
      </div>

      <ProductListingDialog 
        open={listingDialogOpen}
        onOpenChange={setListingDialogOpen}
        onSuccess={loadData}
      />
    </div>
  );
}
