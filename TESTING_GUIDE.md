# CodeAlpha E-Commerce Store - Testing Guide

## 🧪 Complete Testing Checklist

### ✅ Authentication Testing

#### Register User Test
1. Open application
2. Click "Login/Register"
3. Fill registration form:
   - Name: Test User
   - Email: test@example.com
   - Password: testpass123
   - Confirm: testpass123
4. Click "Register"
5. ✅ Should auto-login and show "Logged in successfully!"

#### Login Test
1. Click "Logout" to exit
2. Click "Login/Register"
3. Switch to "Login" tab
4. Enter credentials:
   - Email: test@example.com
   - Password: testpass123
5. Click "Login"
6. ✅ Should login and hide login button

#### Invalid Credentials Test
1. Try login with wrong password
2. ✅ Should show "Invalid email or password" error

### ✅ Product Browsing

#### View Products
1. After login, verify 4 products displayed:
   - Laptop ($999)
   - Phone ($599)
   - Headphones ($199)
   - Tablet ($399)
2. ✅ All products should show name, description, price, stock

#### Product Details
1. Click "View Details" on any product
2. ✅ Modal should show:
   - Product image
   - Full description
   - Price
   - Stock availability
   - Quantity selector
   - "Add to Cart" button

#### Quantity Selection
1. In product details, try different quantities
2. Try quantity 0 and negative (should prevent)
3. ✅ Max quantity should not exceed stock

### ✅ Shopping Cart

#### Add to Cart
1. Open product details
2. Set quantity to 2
3. Click "Add to Cart"
4. ✅ Should show success message
5. ✅ Cart count in navbar should increase to 2

#### Add Multiple Products
1. Add different products with various quantities
2. ✅ Cart count should update correctly
3. Example: Laptop (1) + Phone (2) + Headphones (3) = 6 items

#### View Cart
1. Click "Cart" in navbar
2. ✅ Should display all items with:
   - Product image
   - Name
   - Price per unit
   - Quantity controls
   - Remove button
   - Subtotal and Total

#### Update Quantity
1. In cart, click + button on any item
2. ✅ Quantity should increase
3. Click - button
4. ✅ Quantity should decrease

#### Remove Item
1. Click "Remove" on any cart item
2. ✅ Item should be removed from cart
3. ✅ Cart total should update
4. ✅ Cart count in navbar should decrease

#### Empty Cart
1. Remove all items
2. ✅ Should show "Your cart is empty" message
3. ✅ Checkout button should not appear

### ✅ Checkout & Orders

#### Checkout Process
1. Add 2-3 items to cart
2. Click "Proceed to Checkout"
3. ✅ Should show checkout form with:
   - Shipping address fields
   - Payment method options
   - Order summary

#### Fill Shipping Information
1. Fill all required fields:
   - Full Name: John Doe
   - Email: john@example.com
   - Address: 123 Main St
   - City: New York
   - State: NY
   - ZIP: 10001
2. Select payment method (e.g., Credit Card)
3. Click "Place Order"

#### Order Confirmation
1. ✅ Success modal should appear showing:
   - "Order Placed Successfully!"
   - Order ID
   - Total amount
   - Order status (pending)

#### View Orders
1. Click "Continue Shopping" in success modal
2. Click "Orders" in navbar
3. ✅ Should show order with:
   - Order ID
   - Date
   - Status (pending)
   - List of items
   - Total price
   - Shipping address

#### Multiple Orders
1. Add different items
2. Complete 2-3 more orders
3. Go to Orders page
4. ✅ Should display all orders with newest first

### ✅ Navigation & UI

#### Navigation Buttons
1. ✅ Shop button should show products
2. ✅ Cart button should show cart (with item count)
3. ✅ Orders button should show orders (only visible when logged in)
4. ✅ Active button should be highlighted

#### Responsive Design
1. Open on desktop - ✅ 4 columns of products
2. Open on tablet (resize browser) - ✅ 2-3 columns
3. Open on mobile (resize to 375px) - ✅ 1 column, touch-friendly

#### Modal System
1. All modals should have close button (X)
2. ✅ Click outside should not close (click on backdrop should close in some cases)
3. ✅ Multiple modals should work properly

### ✅ Session Persistence

#### Token Storage
1. Login to application
2. Open browser DevTools (F12)
3. Go to Application → LocalStorage
4. ✅ Should see:
   - `token` - JWT token
   - `userId` - User ID
   - `currentUser` - User data

#### Page Refresh
1. Login and add items to cart
2. Refresh the page
3. ✅ Should still be logged in (token persists)
4. ✅ Auth UI should show logout button

#### Logout
1. Click "Logout"
2. ✅ Should clear localStorage
3. ✅ Should show login button
4. ✅ Should go to products page

### ✅ Error Handling

#### Duplicate Email Registration
1. Try registering with same email twice
2. ✅ Should show "User already exists" error

#### Missing Fields
1. Try submitting forms with empty fields
2. ✅ Browser validation should prevent submission
3. ✅ Server validation should reject request

#### Network Errors
1. Simulate by stopping server (optional advanced testing)
2. ✅ Should show appropriate error messages

### ✅ API Endpoint Testing (Using cURL or Postman)

#### Register Endpoint
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test2@example.com","password":"pass123","name":"Test User"}'
```
✅ Should return: userId and success message

#### Login Endpoint
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"testpass123"}'
```
✅ Should return: token, userId, name, email

#### Get Products
```bash
curl http://localhost:5000/api/products
```
✅ Should return: Array of 4 products

#### Get Cart (with token)
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/cart
```
✅ Should return: Array of cart items

#### Add to Cart
```bash
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"productId":1,"quantity":2}'
```
✅ Should return: Updated cart

#### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "shippingAddress":{
      "fullName":"John Doe",
      "email":"john@example.com",
      "address":"123 Main St",
      "city":"NYC",
      "state":"NY",
      "zip":"10001"
    },
    "paymentMethod":"credit-card"
  }'
```
✅ Should return: Order confirmation with ID

## 📊 Performance Testing

### Load Times
- ✅ Initial page load: < 2 seconds
- ✅ Product list: < 1 second
- ✅ Add to cart: < 500ms
- ✅ Checkout: < 1 second

### Memory Usage
- ✅ Initial load: ~5-10 MB
- ✅ With cart: ~10-15 MB
- ✅ Multiple tabs: Reasonable growth

## 🔐 Security Testing

### Password Security
1. ✅ Passwords are hashed (not stored as plain text)
2. ✅ Bcryptjs with salt rounds

### Token Security
1. ✅ JWT tokens expire after 24 hours
2. ✅ Tokens required for protected routes
3. ✅ Invalid tokens should be rejected

### Input Validation
1. ✅ Email format validation
2. ✅ Password strength
3. ✅ Required field validation

## 🎯 Test Scenarios

### Scenario 1: Complete Purchase Flow
1. Register new account
2. Browse products
3. Add 3 different items to cart
4. Update quantities
5. Remove 1 item
6. Complete checkout
7. Verify order in orders page
✅ Everything should work seamlessly

### Scenario 2: Multiple Users
1. Register User 1 with different products
2. Logout and register User 2
3. Add different products to User 2's cart
4. Verify User 1's cart is separate from User 2
5. ✅ Each user should have isolated cart and orders

### Scenario 3: Cart Abandonment
1. Add items to cart
2. Logout
3. Login again
4. ✅ Cart should be reset (new session)
5. ✅ This is expected behavior for in-memory storage

## ✅ Deployment Checklist

Before deploying to production:
- [ ] All tests passing
- [ ] Responsive design verified on mobile
- [ ] No console errors
- [ ] Database integration complete
- [ ] Environment variables set
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] Input validation complete
- [ ] Error pages created
- [ ] Loading states added
- [ ] Notifications system working

## 📝 Known Limitations

1. **In-Memory Storage**: Data resets on server restart
2. **No Real Payment**: Payment processing is simulated
3. **No Email**: No confirmation emails sent
4. **No Product Upload**: Products are hardcoded
5. **No Admin Panel**: No admin functionality

## 🚀 Next Steps for Production

1. Integrate MongoDB or PostgreSQL
2. Add payment gateway (Stripe/PayPal)
3. Implement email notifications
4. Add admin dashboard
5. Set up CI/CD pipeline
6. Deploy to production server
7. Set up monitoring and logging
8. Configure CDN for static files
9. Add rate limiting and security headers
10. Create backup and recovery system

---

**All tests should pass ✅ when running the application locally!**
