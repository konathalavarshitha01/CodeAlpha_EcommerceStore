# CodeAlpha E-Commerce Store - Full Stack Application

## 🎯 Project Overview

This is a complete full-stack e-commerce application built for **CodeAlpha Internship Task 1**. It features a modern, responsive design with complete shopping cart, user authentication, and order management functionality.

## ✨ Features Implemented

### ✅ User Authentication
- **User Registration** - Create new accounts with email and password
- **User Login** - Secure login with JWT token-based authentication
- **Persistent Sessions** - Session persistence using localStorage
- **Password Security** - Bcrypt hashing for secure password storage

### ✅ Product Management
- **Product Listing** - Display all available products in a responsive grid
- **Product Details** - View detailed information about each product
- **Stock Management** - Real-time stock availability display
- **Product Search** - Easy navigation through product catalog

### ✅ Shopping Cart
- **Add to Cart** - Add products with custom quantities
- **Update Quantity** - Increase or decrease item quantities
- **Remove Items** - Delete products from cart
- **Cart Persistence** - Cart data stored per user session
- **Cart Counter** - Real-time cart item count in navigation

### ✅ Order Processing
- **Checkout Flow** - Multi-step checkout process
- **Shipping Address** - Collect delivery information
- **Payment Method Selection** - Support for multiple payment methods
- **Order Confirmation** - Success modal with order details
- **Order History** - View all past orders with details

### ✅ Frontend
- **Responsive Design** - Mobile-friendly and works on all devices
- **Modern UI** - Clean, intuitive user interface
- **Modal System** - Product details and authentication modals
- **Real-time Updates** - Instant feedback for user actions
- **Error Handling** - User-friendly error messages

### ✅ Backend
- **Express.js Server** - Robust REST API backend
- **CORS Support** - Cross-origin requests enabled
- **JWT Authentication** - Secure token-based authentication
- **In-Memory Database** - Fast data storage for demo purposes
- **RESTful Endpoints** - Clean and organized API structure

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript** - No frameworks for lightweight performance

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **CORS** - Cross-origin support

### Development Tools
- **npm** - Package manager
- **dotenv** - Environment configuration

## 📁 Project Structure

```
CodeAlpha_EcommercStore/
├── server.js                 # Express backend server
├── package.json              # Dependencies and scripts
├── .env                       # Environment variables
├── README.md                  # This file
└── public/
    ├── index.html             # Main HTML file
    ├── style.css              # Stylesheet
    └── script.js              # Frontend JavaScript
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Steps

1. **Clone/Extract the project**
```bash
cd CodeAlpha_EcommercStore
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the server**
```bash
npm start
```

The server will start on `http://localhost:5000`

4. **Open in browser**
```
http://localhost:5000
```

## 📖 Usage Guide

### 1. **User Registration**
- Click "Login/Register" button
- Switch to "Register" tab
- Fill in your details (Name, Email, Password)
- Click "Register"
- Account created and auto-login enabled

### 2. **Browse Products**
- After login, you're on the Shop page
- View all available products in the grid
- Click "View Details" on any product

### 3. **Add to Cart**
- In product details modal:
  - Adjust quantity
  - Click "Add to Cart"
- View cart count in navbar

### 4. **Manage Cart**
- Click "Cart" in navbar
- Adjust quantities with +/- buttons
- Remove items with "Remove" button
- Click "Proceed to Checkout"

### 5. **Place Order**
- Fill in shipping address
- Select payment method
- Review order summary
- Click "Place Order"
- Receive order confirmation

### 6. **View Orders**
- Click "Orders" in navbar
- See all your past orders
- View order details and status

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get specific product

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:productId` - Update item quantity
- `DELETE /api/cart/:productId` - Remove item from cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- Tokens are stored in localStorage
- Tokens expire after 24 hours
- Protected routes require valid token in Authorization header
- Format: `Authorization: Bearer <token>`

## 💾 Data Storage

Currently uses **in-memory storage** for demo purposes:
- `users` - Registered users with hashed passwords
- `products` - Product catalog
- `orders` - User orders
- `carts` - User shopping carts

**Note:** Data resets when server restarts. For production, integrate with MongoDB or PostgreSQL.

## 🎨 Styling

The application features:
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Color Scheme**:
  - Primary: Blue (#2563eb)
  - Secondary: Dark Blue (#1e40af)
  - Success: Green (#10b981)
  - Error: Red (#ef4444)
- **Animations** - Smooth transitions and fade-ins
- **Grid Layout** - Modern CSS Grid for product display

## 📱 Responsive Breakpoints

- **Desktop** - Full layout with 4 product columns
- **Tablet** - 2-3 product columns
- **Mobile** - Single column with touch-friendly buttons

## 🧪 Testing

### Test Accounts
You can create your own account or test with:
- **Email:** test@example.com
- **Password:** password123

### Test Flow
1. Register a new account
2. Browse products
3. Add items to cart
4. Complete checkout
5. View orders

## 🐛 Troubleshooting

### Server won't start
- Ensure Node.js is installed: `node --version`
- Check if port 5000 is available
- Delete `node_modules` and reinstall: `npm install`

### Cart empty after refresh
- Normal behavior - in-memory storage resets
- For persistence, implement database

### CORS errors
- Check if server is running on port 5000
- Verify API_URL in `script.js`

## 🚀 Deployment

### For Production Deployment:

1. **Database Setup**
   - Replace in-memory storage with MongoDB/PostgreSQL
   - Update server.js with database connections

2. **Environment Variables**
   - Change JWT_SECRET to a secure random string
   - Set NODE_ENV=production
   - Add database connection strings

3. **Security**
   - Enable HTTPS
   - Implement rate limiting
   - Add CSRF protection
   - Validate all inputs

4. **Hosting Options**
   - Heroku
   - AWS (Elastic Beanstalk, EC2)
   - Google Cloud Platform
   - DigitalOcean
   - Railway.app

### Example Heroku Deployment:
```bash
# Install Heroku CLI
heroku login
heroku create your-app-name
git push heroku main
```

## 📝 Future Enhancements

- [ ] Integrate with real database (MongoDB/PostgreSQL)
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications for orders
- [ ] Product reviews and ratings
- [ ] Wishlist feature
- [ ] Admin dashboard
- [ ] Search and filtering
- [ ] Product categories
- [ ] User profile management
- [ ] Order tracking
- [ ] Inventory management

## 👨‍💼 Project Requirements Met

✅ **All Task 1 Requirements Completed:**
- ✅ Shopping cart functionality
- ✅ Product details page
- ✅ Order processing
- ✅ User registration/login
- ✅ Database for products, users, orders
- ✅ Frontend: HTML, CSS, JavaScript
- ✅ Backend: Express.js (Node.js)

## 📄 License

This project is created for CodeAlpha Internship Program.

## 📞 Support

For any issues or questions:
- Website: www.codealpha.tech
- Email: services@codealpha.tech
- WhatsApp: +91 9336576683

## 🎓 Learning Outcomes

Through this project, you'll learn:
- Full-stack web development
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- REST API design and development
- User authentication and security
- Database concepts
- Responsive web design
- Deployment strategies

---

**Built with ❤️ for CodeAlpha Internship Program**
