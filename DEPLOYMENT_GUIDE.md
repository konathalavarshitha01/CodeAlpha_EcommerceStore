# CodeAlpha E-Commerce Store - Deployment & GitHub Setup Guide

## 🚀 GitHub Repository Setup

### Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com) and login
2. Click **"+"** in top right → **"New repository"**
3. Repository name: `CodeAlpha_EcommercStore`
4. Description: "Full-stack e-commerce application built with Express.js and Vanilla JavaScript"
5. Set to **Public** (for portfolio visibility)
6. **Do NOT** initialize with README (we have one)
7. Click **"Create repository"**

### Step 2: Initialize Git & Push Code

```bash
cd CodeAlpha_EcommercStore

# Initialize git
git init
git add .
git commit -m "Initial commit: E-commerce store with auth, cart, and orders"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/CodeAlpha_EcommercStore.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: GitHub README Display

Your repository will automatically show the README.md with:
- Project overview
- Features list
- Tech stack
- Installation instructions
- Usage guide
- API documentation

---

## 📤 Deployment Options

### Option 1: Heroku (Recommended for Beginners)

#### Prerequisites
- Heroku account (free tier available)
- Heroku CLI installed

#### Steps

1. **Login to Heroku**
```bash
heroku login
```

2. **Create Heroku App**
```bash
heroku create your-ecommerce-app
```

3. **Update package.json for Heroku**

Add this to package.json:
```json
"engines": {
  "node": "18.x"
}
```

4. **Deploy**
```bash
git push heroku main
```

5. **Open App**
```bash
heroku open
```

#### Production Requirements for Heroku
- Add `Procfile` in root:
```
web: node server.js
```

- Update `.env`:
```
NODE_ENV=production
```

**Cost:** Free tier (limited), paid tier $7/month

**Limitations:** 
- Need to upgrade from free tier
- Database must be added (MongoDB Atlas recommended)

---

### Option 2: Railway.app (Easy & Fast)

#### Steps

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Connect your CodeAlpha_EcommercStore repo
6. Railway auto-detects Node.js
7. Configure environment variables:
   - PORT=5000
   - NODE_ENV=production
   - JWT_SECRET=(generate random string)
8. Deploy automatically!

**Cost:** $5 credit/month free, then pay as you go
**Advantages:** Easy GitHub integration, auto-deploys on push

---

### Option 3: DigitalOcean App Platform

#### Steps

1. Create DigitalOcean account
2. Go to "App Platform"
3. Connect GitHub account
4. Select CodeAlpha_EcommercStore repo
5. Choose Node.js buildpack
6. Set environment variables
7. Create app
8. Domain automatically assigned

**Cost:** $12/month (includes database)
**Advantages:** Reliable, includes database, good documentation

---

### Option 4: AWS Elastic Beanstalk

#### Prerequisites
- AWS account
- AWS CLI installed

#### Steps

1. **Install EB CLI**
```bash
pip install awsebcli --upgrade --user
```

2. **Initialize EB**
```bash
cd CodeAlpha_EcommercStore
eb init -p node.js-18 my-ecommerce-app
```

3. **Create environment**
```bash
eb create my-ecommerce-env
```

4. **Set environment variables**
```bash
eb setenv NODE_ENV=production JWT_SECRET=your_secret_key
```

5. **Deploy**
```bash
eb deploy
```

**Cost:** Varies (free tier available for first year)
**Advantages:** Scalable, reliable infrastructure

---

### Option 5: Google Cloud Platform (App Engine)

#### Prerequisites
- Google Cloud account
- Google Cloud SDK installed

#### Steps

1. **Create app.yaml**
```yaml
runtime: nodejs18

env: standard

handlers:
- url: /.*
  script: auto
```

2. **Deploy**
```bash
gcloud app deploy
```

3. **View logs**
```bash
gcloud app logs read
```

**Cost:** Free tier available ($300 credit)
**Advantages:** Scalable, integrated services

---

## 🗄️ Database Migration Guide

### From In-Memory to MongoDB

#### Step 1: Set up MongoDB Atlas

1. Create account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create free cluster
3. Create database user
4. Get connection string: `mongodb+srv://user:password@cluster.mongodb.net/ecommerce`

#### Step 2: Install MongoDB driver

```bash
npm install mongoose
```

#### Step 3: Update server.js

Replace in-memory storage with Mongoose models:

```javascript
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI);

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Product Schema
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  stock: Number
});

const Product = mongoose.model('Product', productSchema);

// Order Schema
const orderSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  items: Array,
  total: Number,
  shippingAddress: Object,
  paymentMethod: String,
  status: String,
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

// Now update all API routes to use Mongoose instead of arrays
```

#### Step 4: Update Environment Variables

```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/ecommerce
```

---

## 🔒 Production Security Checklist

### Before Deploying

- [ ] Change JWT_SECRET to random 32+ character string
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS (automatic on most platforms)
- [ ] Add rate limiting
- [ ] Add input validation
- [ ] Enable CORS only for your domain
- [ ] Add helmet.js for security headers
- [ ] Set up logging and monitoring
- [ ] Add database backups
- [ ] Enable SSL/TLS certificates

### Security Packages

```bash
npm install helmet express-rate-limit express-validator
```

**Update server.js:**

```javascript
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

app.use(helmet()); // Secure headers

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter); // Apply to API routes
```

---

## 📊 Monitoring & Logging

### Setup Monitoring

1. **PM2 (Node Process Manager)**
```bash
npm install -g pm2
pm2 start server.js
pm2 monit
```

2. **Loggly** (Cloud Logging)
```bash
npm install loggly
```

3. **Sentry** (Error Tracking)
```bash
npm install @sentry/node
```

---

## 🔄 CI/CD Pipeline Setup

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - uses: actions/setup-node@v2
      with:
        node-version: '18'
    - run: npm install
    - run: npm test
    - name: Deploy to Heroku
      run: |
        git push https://heroku:${{ secrets.HEROKU_API_KEY }}@git.heroku.com/${{ secrets.HEROKU_APP_NAME }}.git main
```

---

## 📈 Performance Optimization

### Frontend Optimization

```bash
npm install compression
```

```javascript
const compression = require('compression');
app.use(compression());
```

### Caching

```javascript
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=300');
  next();
});
```

### CDN Setup

- Use CloudFlare for CDN (free tier available)
- Serve static files from CDN
- Reduce server load significantly

---

## 🧪 Pre-Deployment Testing

```bash
# Run tests
npm test

# Check for security vulnerabilities
npm audit

# Check code quality
npm run lint

# Build production bundle
npm run build
```

---

## 📱 Mobile App Version (Optional)

Consider converting to:
- React Native
- Flutter
- Expo (for React Native)

Would reach iOS and Android users!

---

## 💰 Cost Comparison

| Platform | Free Tier | Paid | Database |
|----------|-----------|------|----------|
| Heroku | Yes (limited) | $7/mo | Extra |
| Railway | $5/mo | Pay as go | $15/mo |
| DigitalOcean | No | $12/mo | Included |
| AWS | 1 year free | Variable | Extra |
| Google Cloud | $300 credit | Variable | Extra |

---

## ✅ Deployment Checklist

Before going live:

- [ ] All tests passing
- [ ] GitHub repository created and pushed
- [ ] Environment variables configured
- [ ] Database connected
- [ ] SSL/TLS enabled
- [ ] Rate limiting implemented
- [ ] Logging configured
- [ ] Monitoring set up
- [ ] Backup system in place
- [ ] Domain configured
- [ ] Email notifications working
- [ ] Error pages created

---

## 🆘 Common Deployment Issues

### Port Already in Use
```bash
# Find process on port 5000
lsof -i :5000
# Kill process
kill -9 <PID>
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Connection Timeout
- Check database connection string
- Verify network/firewall settings
- Ensure database is running

### CORS Errors
- Update CORS origin in server.js
- Enable credentials if needed

---

## 📚 Additional Resources

- [Heroku Documentation](https://devcenter.heroku.com/)
- [Railway Docs](https://docs.railway.app/)
- [MongoDB Atlas](https://docs.atlas.mongodb.com/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [Express Security](https://expressjs.com/en/advanced/best-practice-security.html)

---

**Ready to deploy? Choose your platform and get your app live! 🚀**
