import { useState } from 'react';
import { Sprout, Users, Shield, TrendingUp, Phone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AuthDialog from './auth/AuthDialog';

export default function LandingPage() {
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [userRole, setUserRole] = useState<'farmer' | 'buyer'>('farmer');

  const openAuth = (mode: 'login' | 'register', role: 'farmer' | 'buyer') => {
    setAuthMode(mode);
    setUserRole(role);
    setAuthDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-green-900">AkoFresh Market</h1>
              <p className="text-xs text-green-700">Farm to Business Direct</p>
            </div>
          </div>
          <Button onClick={() => openAuth('login', 'farmer')} variant="outline" className="border-green-600 text-green-700 hover:bg-green-50">
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            Connecting Ghana's Agricultural Economy
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Direct Trade Between <span className="text-green-600">Farmers</span> and <span className="text-green-600">Businesses</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A secure B2B marketplace eliminating intermediaries, ensuring fair prices for farmers and reliable supply for commercial buyers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6"
              onClick={() => openAuth('register', 'farmer')}
            >
              <Sprout className="w-5 h-5 mr-2" />
              I'm a Farmer
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-green-600 text-green-700 hover:bg-green-50 text-lg px-8 py-6"
              onClick={() => openAuth('register', 'buyer')}
            >
              <Users className="w-5 h-5 mr-2" />
              I'm a Buyer
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose AkoFresh Market?
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Built specifically for Ghana's agricultural B2B trade with features that protect both farmers and buyers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="border-2 hover:border-green-500 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">Secure Escrow</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Payments held safely until delivery is confirmed. Both parties protected.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-500 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">USSD Access</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Works on any phone. Farmers can list products via *120*CODE# without internet.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-500 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">Fair Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Direct trade means better prices for farmers and lower costs for buyers.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-500 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">Verified Users</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  All farmers and buyers verified for trust and reliability in every transaction.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple Process, Powerful Results
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Farmer Flow */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <Sprout className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">For Farmers</h4>
              </div>
              <ol className="space-y-4">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">1</span>
                  <div>
                    <p className="font-semibold text-gray-900">List Your Produce</p>
                    <p className="text-sm text-gray-600">Via smartphone or USSD code</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">2</span>
                  <div>
                    <p className="font-semibold text-gray-900">Receive Orders</p>
                    <p className="text-sm text-gray-600">Get SMS notifications instantly</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">3</span>
                  <div>
                    <p className="font-semibold text-gray-900">Deliver Product</p>
                    <p className="text-sm text-gray-600">Coordinate pickup with buyer</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">4</span>
                  <div>
                    <p className="font-semibold text-gray-900">Get Paid</p>
                    <p className="text-sm text-gray-600">Mobile Money payment released (3% fee)</p>
                  </div>
                </li>
              </ol>
            </div>

            {/* Buyer Flow */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">For Buyers</h4>
              </div>
              <ol className="space-y-4">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">1</span>
                  <div>
                    <p className="font-semibold text-gray-900">Browse Products</p>
                    <p className="text-sm text-gray-600">Filter by location, quality, date</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">2</span>
                  <div>
                    <p className="font-semibold text-gray-900">Place Order</p>
                    <p className="text-sm text-gray-600">Pay via Mobile Money (held in escrow)</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">3</span>
                  <div>
                    <p className="font-semibold text-gray-900">Receive Product</p>
                    <p className="text-sm text-gray-600">Coordinate delivery with farmer</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">4</span>
                  <div>
                    <p className="font-semibold text-gray-900">Confirm Delivery</p>
                    <p className="text-sm text-gray-600">Payment released to farmer</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-green-600">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Agricultural Business?
          </h3>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of farmers and buyers already trading on AkoFresh Market
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-green-600 hover:bg-green-50 text-lg px-8 py-6"
              onClick={() => openAuth('register', 'farmer')}
            >
              Get Started as Farmer
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-white text-white hover:bg-green-700 text-lg px-8 py-6"
              onClick={() => openAuth('register', 'buyer')}
            >
              Get Started as Buyer
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <Sprout className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-white">AkoFresh Market</span>
              </div>
              <p className="text-sm">
                Connecting Ghana's farmers directly with commercial buyers for a more efficient agricultural economy.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4">Contact</h5>
              <p className="text-sm">Email: info@akofresh.com</p>
              <p className="text-sm">Phone: +233 XX XXX XXXX</p>
              <p className="text-sm">USSD: *120*CODE#</p>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4">Quick Links</h5>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-green-400">About Us</a></li>
                <li><a href="#" className="hover:text-green-400">How It Works</a></li>
                <li><a href="#" className="hover:text-green-400">Support</a></li>
                <li><a href="#" className="hover:text-green-400">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 AkoFresh Market. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <AuthDialog 
        open={authDialogOpen}
        onOpenChange={setAuthDialogOpen}
        mode={authMode}
        role={userRole}
      />
    </div>
  );
}
