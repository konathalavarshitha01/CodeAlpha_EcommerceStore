# CodeAlpha E-Commerce Store - API Documentation

## 📡 Base URL
```
http://localhost:5000/api
```

## 🔐 Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

Tokens are obtained from the login endpoint and expire after 24 hours.

---

## 🔑 Authentication Endpoints

### 1. Register User
Create a new user account.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (201 Created):**
```json
{
  "message": "User registered successfully",
  "userId": 1
}
```

**Error Responses:**
- `400 Bad Request` - Missing fields or user already exists
```json
{
  "message": "All fields are required"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securePassword123"
  }'
```

---

### 2. Login User
Authenticate and receive a JWT token.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Error Responses:**
- `400 Bad Request` - Invalid credentials
```json
{
  "message": "Invalid email or password"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securePassword123"
  }'
```

---

## 🛍️ Product Endpoints

### 3. Get All Products
Retrieve all available products.

**Endpoint:** `GET /products`

**Authentication:** Not required

**Query Parameters:** None

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Laptop",
    "price": 999,
    "description": "High-performance laptop",
    "image": "laptop.jpg",
    "stock": 5
  },
  {
    "id": 2,
    "name": "Phone",
    "price": 599,
    "description": "Latest smartphone",
    "image": "phone.jpg",
    "stock": 10
  }
]
```

**cURL Example:**
```bash
curl http://localhost:5000/api/products
```

---

### 4. Get Single Product
Retrieve details of a specific product.

**Endpoint:** `GET /products/:id`

**Authentication:** Not required

**URL Parameters:**
- `id` (integer) - Product ID

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Laptop",
  "price": 999,
  "description": "High-performance laptop",
  "image": "laptop.jpg",
  "stock": 5
}
```

**Error Responses:**
- `404 Not Found` - Product doesn't exist
```json
{
  "message": "Product not found"
}
```

**cURL Example:**
```bash
curl http://localhost:5000/api/products/1
```

---

## 🛒 Cart Endpoints

### 5. Get User Cart
Retrieve all items in user's shopping cart.

**Endpoint:** `GET /cart`

**Authentication:** Required ✅

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Laptop",
    "price": 999,
    "description": "High-performance laptop",
    "image": "laptop.jpg",
    "stock": 5,
    "quantity": 2
  },
  {
    "id": 2,
    "name": "Phone",
    "price": 599,
    "description": "Latest smartphone",
    "image": "phone.jpg",
    "stock": 10,
    "quantity": 1
  }
]
```

**cURL Example:**
```bash
curl -H "Authorization: Bearer <token>" \
  http://localhost:5000/api/cart
```

---

### 6. Add Item to Cart
Add a product to the user's shopping cart.

**Endpoint:** `POST /cart`

**Authentication:** Required ✅

**Request Body:**
```json
{
  "productId": 1,
  "quantity": 2
}
```

**Response (200 OK):**
```json
{
  "message": "Added to cart",
  "cart": [
    {
      "id": 1,
      "name": "Laptop",
      "price": 999,
      "quantity": 2
    }
  ]
}
```

**Error Responses:**
- `404 Not Found` - Product doesn't exist
```json
{
  "message": "Product not found"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/cart \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": 1,
    "quantity": 2
  }'
```

---

### 7. Update Cart Item Quantity
Modify the quantity of an item in the cart.

**Endpoint:** `PUT /cart/:productId`

**Authentication:** Required ✅

**URL Parameters:**
- `productId` (integer) - Product ID in cart

**Request Body:**
```json
{
  "quantity": 3
}
```

**Response (200 OK):**
```json
{
  "message": "Cart updated",
  "cart": [
    {
      "id": 1,
      "name": "Laptop",
      "price": 999,
      "quantity": 3
    }
  ]
}
```

**Note:** If quantity is <= 0, item is removed from cart.

**cURL Example:**
```bash
curl -X PUT http://localhost:5000/api/cart/1 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 3
  }'
```

---

### 8. Remove Item from Cart
Remove a product from the user's shopping cart.

**Endpoint:** `DELETE /cart/:productId`

**Authentication:** Required ✅

**URL Parameters:**
- `productId` (integer) - Product ID to remove

**Response (200 OK):**
```json
{
  "message": "Removed from cart",
  "cart": []
}
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:5000/api/cart/1 \
  -H "Authorization: Bearer <token>"
```

---

## 📦 Order Endpoints

### 9. Create Order
Place an order with items from cart.

**Endpoint:** `POST /orders`

**Authentication:** Required ✅

**Request Body:**
```json
{
  "shippingAddress": {
    "fullName": "John Doe",
    "email": "john@example.com",
    "address": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "zip": "10001"
  },
  "paymentMethod": "credit-card"
}
```

**Response (201 Created):**
```json
{
  "message": "Order created successfully",
  "order": {
    "id": 1,
    "userId": 1,
    "items": [
      {
        "id": 1,
        "name": "Laptop",
        "price": 999,
        "quantity": 2
      }
    ],
    "total": 1998,
    "shippingAddress": {
      "fullName": "John Doe",
      "email": "john@example.com",
      "address": "123 Main Street",
      "city": "New York",
      "state": "NY",
      "zip": "10001"
    },
    "paymentMethod": "credit-card",
    "status": "pending",
    "createdAt": "2026-06-29T16:30:12.698Z"
  }
}
```

**Error Responses:**
- `400 Bad Request` - Cart is empty
```json
{
  "message": "Cart is empty"
}
```

**Payment Methods Supported:**
- `credit-card`
- `debit-card`
- `paypal`

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "shippingAddress": {
      "fullName": "John Doe",
      "email": "john@example.com",
      "address": "123 Main Street",
      "city": "New York",
      "state": "NY",
      "zip": "10001"
    },
    "paymentMethod": "credit-card"
  }'
```

---

### 10. Get User Orders
Retrieve all orders placed by the user.

**Endpoint:** `GET /orders`

**Authentication:** Required ✅

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "userId": 1,
    "items": [
      {
        "id": 1,
        "name": "Laptop",
        "price": 999,
        "quantity": 2
      }
    ],
    "total": 1998,
    "shippingAddress": {
      "fullName": "John Doe",
      "email": "john@example.com",
      "address": "123 Main Street",
      "city": "New York",
      "state": "NY",
      "zip": "10001"
    },
    "paymentMethod": "credit-card",
    "status": "pending",
    "createdAt": "2026-06-29T16:30:12.698Z"
  }
]
```

**cURL Example:**
```bash
curl -H "Authorization: Bearer <token>" \
  http://localhost:5000/api/orders
```

---

## 📊 API Response Codes

| Code | Status | Meaning |
|------|--------|---------|
| 200 | OK | Successful request |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid input or request error |
| 401 | Unauthorized | Missing or invalid authentication token |
| 404 | Not Found | Resource not found |
| 500 | Server Error | Internal server error |

---

## 🧪 Testing the API

### Using cURL

1. **Register**
```bash
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }' | jq -r '.userId')
```

2. **Login**
```bash
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }' | jq -r '.token')
```

3. **Get Products**
```bash
curl -s http://localhost:5000/api/products | jq
```

4. **Add to Cart**
```bash
curl -s -X POST http://localhost:5000/api/cart \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": 1,
    "quantity": 2
  }' | jq
```

5. **Create Order**
```bash
curl -s -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "shippingAddress": {
      "fullName": "John Doe",
      "email": "john@example.com",
      "address": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zip": "10001"
    },
    "paymentMethod": "credit-card"
  }' | jq
```

---

### Using Postman

1. **Create Collection:** "CodeAlpha E-Commerce"
2. **Set Variable:** `{{base_url}}` = `http://localhost:5000/api`
3. **Import Requests:** Create folders for Auth, Products, Cart, Orders
4. **Add Pre-request Script** for token management

---

## 🔒 Security Notes

- **HTTPS:** Use HTTPS in production
- **CORS:** Configure allowed origins
- **Rate Limiting:** Implement rate limiting
- **Input Validation:** All inputs are validated
- **Password Hashing:** Bcryptjs with salt rounds
- **Token Expiry:** Tokens expire after 24 hours

---

## 📈 Performance Tips

1. **Cache Products:** GET /products is cacheable
2. **Paginate Orders:** Implement pagination for large datasets
3. **Database Indexes:** Index email field for quick lookups
4. **Connection Pooling:** Use connection pools for databases

---

## 🐛 Error Handling

All errors return JSON with message:

```json
{
  "message": "Error description"
}
```

Appropriate HTTP status codes are used for each error type.

---

## 🚀 API Versioning

Current Version: **v1** (implicit)

Future versions may use: `/api/v2/...`

---

## 📚 Integration Examples

### JavaScript/Fetch API

```javascript
// Login
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'password123'
  })
});

const data = await response.json();
const token = data.token;

// Add to cart
await fetch('http://localhost:5000/api/cart', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    productId: 1,
    quantity: 2
  })
});
```

---

**For more information, see README.md and TESTING_GUIDE.md**
