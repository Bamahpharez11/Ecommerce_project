# AkoFresh Market - B2B Agricultural Marketplace

A mobile-first digital platform connecting Ghanaian smallholder farmers directly with commercial buyers through secure transactions and USSD accessibility.

## 🌾 Overview

AkoFresh Market eliminates intermediaries in Ghana's agricultural supply chain by providing a transparent B2B marketplace where farmers can list their produce and commercial buyers (restaurants, hotels, food processors) can source fresh, local products directly.

## ✨ Key Features

### For Farmers
- **Product Listing Management**: 
  - Create new product listings with full details (category, quality grade, quantity, price, location, availability)
  - **Edit existing products** - Update any product details including images
  - **Delete products** - Remove products from marketplace with confirmation
  - **Image upload** - Add custom product images (up to 5MB, with preview)
- **Order Management**: Accept/reject orders, track delivery status
- **Secure Payments**: Receive payments via Mobile Money after delivery confirmation (3% platform fee)
- **Inventory Tracking**: Automatic quantity updates when orders are placed
- **USSD Access**: List products via *120*CODE# for feature phone users (UI ready, backend integration pending)

### For Buyers
- **Product Marketplace**: Browse and search fresh produce with filters (category, quality, location)
- **Real-time Availability**: See current stock levels and product status
- **Secure Ordering**: Place orders with escrow payment protection
- **Order Tracking**: Monitor order status from placement to delivery
- **Mobile Money Integration**: Pay securely with MTN, Vodafone, or AirtelTigo (mock implementation)

### Security Features
- **Escrow System**: Payments held until delivery confirmation protects both parties
- **User Verification**: Role-based access control (farmer/buyer/admin)
- **Transaction Tracking**: Complete order lifecycle management
- **Automatic Inventory Management**: Product quantities update automatically with orders

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🎨 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod validation
- **State Management**: React Context API + localStorage
- **Icons**: Lucide React
- **Date Handling**: date-fns

## 📱 User Flows

### Farmer Journey
1. Register/Login as farmer
2. List products via web interface (or USSD)
   - Add product details and upload images
   - Set pricing and availability
3. Receive order notifications
4. Accept/reject orders
5. Coordinate delivery
6. Confirm delivery completion
7. Receive Mobile Money payment (minus 3% fee)
8. **Edit/update products** as needed
9. **Delete products** when no longer available

### Buyer Journey
1. Register/Login as buyer
2. Browse marketplace with filters
3. View real-time product availability
4. Place order and pay via Mobile Money (held in escrow)
5. Wait for farmer acceptance
6. Coordinate delivery
7. Confirm delivery to release payment

## 🎯 Current Implementation Status

### ✅ Completed
- Landing page with authentication
- Farmer dashboard with product listing
- **Product editing with image upload**
- **Product deletion with confirmation**
- **Automatic inventory management**
- Buyer dashboard with marketplace
- Order management system
- Mock escrow payment flow
- Responsive mobile-first design
- Role-based dashboards
- Real-time product availability updates

### 🔄 Mock/Demo Features
- Authentication (localStorage-based)
- Payment processing (simulated Mobile Money)
- Product data (localStorage with mock data)
- Order management (localStorage)
- Image storage (base64 encoding in localStorage)

### 📋 Production Requirements
- Backend API (PHP 8+ MVC recommended per PRD)
- MySQL database
- Real Mobile Money API integration (MTN, Vodafone, AirtelTigo)
- Cloud image storage (AWS S3, Cloudinary, etc.)
- USSD gateway integration
- SMS notification service
- Admin dashboard
- User verification system

## 🎨 Design System

- **Primary Color**: Green (#16a34a) - Agricultural theme
- **Typography**: System fonts with clear hierarchy
- **Components**: shadcn/ui for consistency
- **Spacing**: Tailwind's spacing scale
- **Responsive**: Mobile-first with breakpoints at sm/md/lg

## 📊 Data Models

### Product
- Category, name, quality grade (A/B/C)
- Quantity, unit, price per unit
- Location, availability date
- Farmer information
- Status (available/reserved/sold)
- Image URL (base64 or external URL)

### Order
- Product details and quantity
- Buyer and farmer information
- Total amount, platform fee, farmer amount
- Status (pending/accepted/delivered/completed/rejected/disputed)
- Payment status (pending/escrowed/released/refunded)
- Delivery address and notes

## 🔧 Backend Functions Implemented

### Product Management
- `getStoredProducts()` - Retrieve all products from localStorage
- `setStoredProducts(products)` - Save products to localStorage
- `updateProductQuantity(productId, quantity)` - Reduce quantity when order placed
- `restoreProductQuantity(productId, quantity)` - Restore quantity when order rejected

### Order Management
- `getStoredOrders()` - Retrieve all orders
- `setStoredOrders(orders)` - Save orders
- Order status updates (pending → accepted → delivered → completed)
- Payment status tracking (escrowed → released/refunded)

### Image Handling
- File validation (type and size)
- Base64 encoding for preview and storage
- Image preview before upload
- Maximum file size: 5MB

## 🔐 Security Notes

- All sensitive data should be handled server-side in production
- Implement proper authentication with JWT/sessions
- Use HTTPS for all API calls
- Validate all inputs server-side
- Implement rate limiting on authentication endpoints
- Store passwords with bcrypt hashing
- Use cloud storage for images (not base64 in production)

## 📝 License

This project is part of the AkoFresh Market initiative to improve Ghana's agricultural economy.

## 🤝 Contributing

This is a demonstration/prototype. For production deployment, implement the backend requirements outlined in the PRD.
