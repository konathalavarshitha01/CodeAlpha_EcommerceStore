# 🚀 Quick Start Guide

Get your CodeAlpha E-Commerce Store running in 60 seconds!

## ⚡ Fast Setup (3 Commands)

```bash
# 1. Install dependencies (one-time)
npm install

# 2. Start the server
npm start

# 3. Open your browser
# http://localhost:5000
```

**That's it! 🎉**

---

## 🎯 First Time? Follow This:

### Step 1: Open the App
```
http://localhost:5000
```

### Step 2: Register Account
- Click **"Login/Register"** button
- Fill in your details:
  - Name: Your Name
  - Email: your@email.com
  - Password: Choose a password
- Click **"Register"**

### Step 3: Start Shopping
- Browse products
- Click **"View Details"** to see more
- Adjust quantity and click **"Add to Cart"**
- View your cart (item count shows in navbar)

### Step 4: Checkout
- Click **"Cart"** button
- Click **"Proceed to Checkout"**
- Fill in shipping address
- Select payment method
- Click **"Place Order"**

### Step 5: View Orders
- Click **"Orders"** to see your purchase history

---

## 📁 What's Included?

```
CodeAlpha_EcommercStore/
├── server.js          ← Backend (Express.js)
├── public/
│   ├── index.html     ← Frontend HTML
│   ├── style.css      ← Styling
│   └── script.js      ← JavaScript functionality
├── package.json       ← Dependencies
├── README.md          ← Full documentation
├── API_DOCUMENTATION.md
├── TESTING_GUIDE.md
├── DEPLOYMENT_GUIDE.md
└── PROJECT_SUMMARY.md
```

---

## 🔧 Available Commands

```bash
# Start the server
npm start

# Stop the server
# Press Ctrl + C

# Install dependencies
npm install

# Check installed packages
npm list
```

---

## 🧪 Test It Out

### Try These Actions:
1. ✅ Register multiple accounts
2. ✅ Add items to cart
3. ✅ Update quantities
4. ✅ Remove items
5. ✅ Complete checkout
6. ✅ View order history

---

## 🐛 Troubleshooting

### Port 5000 Already in Use?
```bash
# Find what's using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Modules Not Found?
```bash
# Reinstall dependencies
npm install
```

### Server Won't Start?
- Make sure you have Node.js installed: `node --version`
- Delete `node_modules` folder
- Run `npm install` again

---

## 📚 Learn More

- **Full Docs:** See `README.md`
- **API Reference:** See `API_DOCUMENTATION.md`
- **Testing:** See `TESTING_GUIDE.md`
- **Deployment:** See `DEPLOYMENT_GUIDE.md`

---

## 🚀 Next Steps

### Deploy Your App (Choose One):
- **Heroku** - Easy setup, $7/month
- **Railway.app** - Modern, $5/month credit
- **DigitalOcean** - Reliable, $12/month
- **AWS** - Scalable, free tier available

👉 See `DEPLOYMENT_GUIDE.md` for step-by-step instructions

---

## 🎓 What You're Using

**Frontend:**
- HTML, CSS, JavaScript (no frameworks!)

**Backend:**
- Node.js + Express.js
- JWT Authentication
- Bcryptjs for security

**Features:**
- User registration & login
- Product browsing
- Shopping cart
- Checkout & orders
- Order history

---

## 💡 Pro Tips

1. **Use DevTools** - Press F12 to see network requests
2. **Check Console** - See any errors or logs
3. **Test API** - Use cURL or Postman (see API docs)
4. **Create Multiple Accounts** - Test user isolation

---

## ✅ You're Ready!

Everything is set up and ready to go. Start with `npm start` and enjoy exploring your e-commerce store!

---

**Need Help?** Check the documentation files or reach out to services@codealpha.tech

**Happy coding! 🚀**
