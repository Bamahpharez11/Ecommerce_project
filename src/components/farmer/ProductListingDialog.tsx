import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { getStoredProducts, setStoredProducts } from '@/lib/mockData';
import { Product } from '@/types';
import { Loader2 } from 'lucide-react';

interface ProductListingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  product?: Product;
}

const categories = ['Vegetables', 'Fruits', 'Grains', 'Tubers', 'Legumes'];
const qualities = ['Grade A', 'Grade B', 'Grade C'];
const units = ['kg', 'pieces', 'bags', 'crates'];

export default function ProductListingDialog({ open, onOpenChange, onSuccess, product }: ProductListingDialogProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>(product?.imageUrl || '');

  const [formData, setFormData] = useState({
    category: product?.category || '',
    name: product?.name || '',
    quality: product?.quality || 'Grade A',
    quantity: product?.quantity?.toString() || '',
    unit: product?.unit || 'kg',
    pricePerUnit: product?.pricePerUnit?.toString() || '',
    location: product?.location || '',
    availableDate: product?.availableDate ? new Date(product.availableDate).toISOString().split('T')[0] : '',
    description: product?.description || '',
  });

  // Update form when product changes
  useEffect(() => {
    if (product) {
      setFormData({
        category: product.category,
        name: product.name,
        quality: product.quality,
        quantity: product.quantity.toString(),
        unit: product.unit,
        pricePerUnit: product.pricePerUnit.toString(),
        location: product.location,
        availableDate: new Date(product.availableDate).toISOString().split('T')[0],
        description: product.description || '',
      });
      setImagePreview(product.imageUrl || '');
    } else {
      setFormData({
        category: '',
        name: '',
        quality: 'Grade A',
        quantity: '',
        unit: 'kg',
        pricePerUnit: '',
        location: '',
        availableDate: '',
        description: '',
      });
      setImagePreview('');
    }
  }, [product]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: 'Invalid file type',
          description: 'Please upload an image file',
          variant: 'destructive',
        });
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: 'File too large',
          description: 'Please upload an image smaller than 5MB',
          variant: 'destructive',
        });
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const products = getStoredProducts();
      
      if (product) {
        // Update existing product
        const productIndex = products.findIndex(p => p.id === product.id);
        if (productIndex !== -1) {
          products[productIndex] = {
            ...products[productIndex],
            category: formData.category,
            name: formData.name,
            quality: formData.quality as 'Grade A' | 'Grade B' | 'Grade C',
            quantity: parseFloat(formData.quantity),
            unit: formData.unit,
            pricePerUnit: parseFloat(formData.pricePerUnit),
            location: formData.location,
            availableDate: new Date(formData.availableDate).toISOString(),
            description: formData.description,
            imageUrl: imagePreview || product.imageUrl,
          };
          setStoredProducts(products);

          toast({
            title: 'Product updated successfully!',
            description: 'Your changes have been saved',
          });
        }
      } else {
        // Create new product
        const newProduct: Product = {
          id: Math.random().toString(36).substr(2, 9),
          farmerId: user!.id,
          farmerName: user!.name,
          farmerPhone: user!.phone,
          category: formData.category,
          name: formData.name,
          quality: formData.quality as 'Grade A' | 'Grade B' | 'Grade C',
          quantity: parseFloat(formData.quantity),
          unit: formData.unit,
          pricePerUnit: parseFloat(formData.pricePerUnit),
          location: formData.location,
          availableDate: new Date(formData.availableDate).toISOString(),
          description: formData.description,
          imageUrl: imagePreview || `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000000)}?w=400&q=80`,
          status: 'available',
          createdAt: new Date().toISOString(),
        };

        products.push(newProduct);
        setStoredProducts(products);

        toast({
          title: 'Product listed successfully!',
          description: 'Your product is now visible to buyers',
        });
      }

      // Reset form
      setFormData({
        category: '',
        name: '',
        quality: 'Grade A',
        quantity: '',
        unit: 'kg',
        pricePerUnit: '',
        location: '',
        availableDate: '',
        description: '',
      });
      setImagePreview('');

      onSuccess();
      onOpenChange(false);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to list product. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{product ? 'Edit Product' : 'List New Product'}</DialogTitle>
          <DialogDescription>
            {product ? 'Update your product details' : 'Add your produce to the marketplace for buyers to discover'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image Upload */}
          <div className="space-y-2">
            <Label htmlFor="image">Product Image</Label>
            <div className="flex flex-col gap-3">
              {imagePreview && (
                <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
                  <img 
                    src={imagePreview} 
                    alt="Product preview" 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="cursor-pointer"
              />
              <p className="text-xs text-gray-500">Upload a clear image of your product (max 5MB)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                placeholder="e.g., Fresh Tomatoes"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quality">Quality Grade *</Label>
              <Select value={formData.quality} onValueChange={(v) => setFormData({ ...formData, quality: v as 'Grade A' | 'Grade B' | 'Grade C' })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {qualities.map(q => (
                    <SelectItem key={q} value={q}>{q}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity *</Label>
              <div className="flex gap-2">
                <Input
                  id="quantity"
                  type="number"
                  step="0.01"
                  placeholder="100"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                  className="flex-1"
                />
                <Select value={formData.unit} onValueChange={(v) => setFormData({ ...formData, unit: v })}>
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {units.map(u => (
                      <SelectItem key={u} value={u}>{u}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price per Unit (GH₵) *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                placeholder="4.50"
                value={formData.pricePerUnit}
                onChange={(e) => setFormData({ ...formData, pricePerUnit: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                placeholder="e.g., Akumadan, Ashanti Region"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="availableDate">Available Date *</Label>
              <Input
                id="availableDate"
                type="date"
                value={formData.availableDate}
                onChange={(e) => setFormData({ ...formData, availableDate: e.target.value })}
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Describe your product quality, farming methods, etc."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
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
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {product ? 'Updating...' : 'Listing...'}
                </>
              ) : (
                product ? 'Update Product' : 'List Product'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
