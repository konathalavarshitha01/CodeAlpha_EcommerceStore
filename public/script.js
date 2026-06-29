// API Configuration
const API_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('token');
let currentUserId = localStorage.getItem('userId');
let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

// DOM Elements
const authModal = document.getElementById('authModal');
const detailsModal = document.getElementById('detailsModal');
const successModal = document.getElementById('successModal');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const homeBtn = document.getElementById('homeBtn');
const cartBtn = document.getElementById('cartBtn');
const ordersBtn = document.getElementById('ordersBtn');
const cartCount = document.getElementById('cartCount');

// Pages
const productsPage = document.getElementById('productsPage');
const cartPage = document.getElementById('cartPage');
const checkoutPage = document.getElementById('checkoutPage');
const ordersPage = document.getElementById('ordersPage');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
    loadProducts();
    setupEventListeners();
});

// ============ EVENT LISTENERS SETUP ============
function setupEventListeners() {
    // Auth Modal
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.remove('active');
        });
    });

    // Tab switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`${tabName}Form`).classList.add('active');
        });
    });

    // Auth Forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);

    // Navigation
    loginBtn.addEventListener('click', () => {
        authModal.classList.add('active');
        document.querySelector('.tab-btn').click(); // Reset to login tab
    });

    logoutBtn.addEventListener('click', handleLogout);
    homeBtn.addEventListener('click', () => showPage('products'));
    cartBtn.addEventListener('click', () => {
        showPage('cart');
        loadCart();
    });
    ordersBtn.addEventListener('click', () => {
        showPage('orders');
        loadOrders();
    });

    // Cart
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        showPage('checkout');
        loadCheckoutSummary();
    });

    document.getElementById('backToCartBtn').addEventListener('click', () => {
        showPage('cart');
        loadCart();
    });

    // Checkout
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);

    // Success Modal
    document.getElementById('successCloseBtn').addEventListener('click', () => {
        successModal.classList.remove('active');
        showPage('products');
        loadProducts();
    });
}

// ============ AUTH FUNCTIONS ============
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message);

        authToken = data.token;
        currentUserId = data.userId;
        currentUser = { id: data.userId, name: data.name, email: data.email };

        localStorage.setItem('token', authToken);
        localStorage.setItem('userId', currentUserId);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));

        updateAuthUI();
        authModal.classList.remove('active');
        document.getElementById('loginForm').reset();
        showSuccessMessage('Logged in successfully!');
    } catch (error) {
        document.getElementById('loginError').textContent = error.message;
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('registerConfirm').value;

    if (password !== confirm) {
        document.getElementById('registerError').textContent = 'Passwords do not match';
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message);

        document.getElementById('registerError').textContent = '';
        document.getElementById('registerForm').reset();

        // Auto-login after registration
        setTimeout(() => {
            document.getElementById('loginEmail').value = email;
            document.getElementById('loginPassword').value = password;
            document.getElementById('loginForm').dispatchEvent(new Event('submit'));
            document.querySelector('.tab-btn').click();
        }, 500);
    } catch (error) {
        document.getElementById('registerError').textContent = error.message;
    }
}

function handleLogout() {
    authToken = null;
    currentUserId = null;
    currentUser = null;
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showPage('products');
    loadProducts();
}

function updateAuthUI() {
    if (authToken) {
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'block';
        ordersBtn.style.display = 'block';
        cartBtn.style.display = 'block';
    } else {
        loginBtn.style.display = 'block';
        logoutBtn.style.display = 'none';
        ordersBtn.style.display = 'none';
        cartBtn.style.display = 'none';
        cartCount.textContent = '0';
    }
}

// ============ PAGE NAVIGATION ============
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    switch(pageName) {
        case 'products':
            productsPage.classList.add('active');
            homeBtn.classList.add('active');
            break;
        case 'cart':
            if (!authToken) {
                alert('Please login to view cart');
                authModal.classList.add('active');
                return;
            }
            cartPage.classList.add('active');
            cartBtn.classList.add('active');
            break;
        case 'checkout':
            checkoutPage.classList.add('active');
            break;
        case 'orders':
            if (!authToken) {
                alert('Please login to view orders');
                authModal.classList.add('active');
                return;
            }
            ordersPage.classList.add('active');
            ordersBtn.classList.add('active');
            break;
    }
}

// ============ PRODUCTS ============
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        const products = await response.json();

        const grid = document.getElementById('productsGrid');
        grid.innerHTML = '';

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-image">🛍️</div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-description">${product.description}</div>
                    <div class="product-price">$${product.price}</div>
                    <div class="product-stock">Stock: ${product.stock}</div>
                    <button class="btn-primary" onclick="showProductDetails(${product.id})">View Details</button>
                </div>
            `;
            grid.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

async function showProductDetails(productId) {
    try {
        const response = await fetch(`${API_URL}/products/${productId}`);
        const product = await response.json();

        document.getElementById('detailName').textContent = product.name;
        document.getElementById('detailDescription').textContent = product.description;
        document.getElementById('detailPrice').textContent = product.price;
        document.getElementById('detailStock').textContent = product.stock;
        document.getElementById('quantityInput').value = 1;
        document.getElementById('quantityInput').max = product.stock;

        document.getElementById('addToCartBtn').onclick = () => addToCart(productId);

        detailsModal.classList.add('active');
    } catch (error) {
        console.error('Error loading product details:', error);
    }
}

// ============ CART ============
async function addToCart(productId) {
    if (!authToken) {
        alert('Please login to add items to cart');
        authModal.classList.add('active');
        return;
    }

    const quantity = parseInt(document.getElementById('quantityInput').value);

    try {
        const response = await fetch(`${API_URL}/cart`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ productId, quantity })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message);

        detailsModal.classList.remove('active');
        updateCartCount();
        showSuccessMessage('Added to cart!');
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

async function loadCart() {
    if (!authToken) return;

    try {
        const response = await fetch(`${API_URL}/cart`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        const cart = await response.json();
        const cartItems = document.getElementById('cartItems');
        const emptyCart = document.getElementById('emptyCart');
        const cartSummary = document.getElementById('cartSummary');

        if (cart.length === 0) {
            emptyCart.style.display = 'block';
            cartSummary.style.display = 'none';
            cartItems.innerHTML = '';
            return;
        }

        emptyCart.style.display = 'none';
        cartSummary.style.display = 'block';

        cartItems.innerHTML = '';
        let subtotal = 0;

        cart.forEach(item => {
            subtotal += item.price * item.quantity;
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">🛍️</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price} each</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" readonly>
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
            `;
            cartItems.appendChild(cartItem);
        });

        document.getElementById('subtotal').textContent = `$${subtotal}`;
        document.getElementById('total').textContent = `$${subtotal + 10}`;
    } catch (error) {
        console.error('Error loading cart:', error);
    }
}

async function updateCartQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    try {
        const response = await fetch(`${API_URL}/cart/${productId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ quantity: newQuantity })
        });

        if (!response.ok) throw new Error('Failed to update cart');
        loadCart();
        updateCartCount();
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

async function removeFromCart(productId) {
    try {
        const response = await fetch(`${API_URL}/cart/${productId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        if (!response.ok) throw new Error('Failed to remove item');
        loadCart();
        updateCartCount();
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

async function updateCartCount() {
    if (!authToken) {
        cartCount.textContent = '0';
        return;
    }

    try {
        const response = await fetch(`${API_URL}/cart`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        const cart = await response.json();
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = total;
    } catch (error) {
        console.error('Error updating cart count:', error);
    }
}

// ============ CHECKOUT ============
async function loadCheckoutSummary() {
    if (!authToken) return;

    try {
        const response = await fetch(`${API_URL}/cart`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        const cart = await response.json();
        const summary = document.getElementById('checkoutSummary');
        let subtotal = 0;

        summary.innerHTML = '';
        cart.forEach(item => {
            subtotal += item.price * item.quantity;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'summary-item';
            itemDiv.innerHTML = `
                <span>${item.name} x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            `;
            summary.appendChild(itemDiv);
        });

        const shippingDiv = document.createElement('div');
        shippingDiv.className = 'summary-item';
        shippingDiv.innerHTML = `<span>Shipping</span><span>$10.00</span>`;
        summary.appendChild(shippingDiv);

        const totalDiv = document.createElement('div');
        totalDiv.className = 'summary-item';
        totalDiv.style.fontWeight = 'bold';
        totalDiv.style.marginTop = '1rem';
        totalDiv.style.paddingTop = '1rem';
        totalDiv.style.borderTop = '2px solid #e5e7eb';
        totalDiv.innerHTML = `<span>Total</span><span>$${(subtotal + 10).toFixed(2)}</span>`;
        summary.appendChild(totalDiv);

        // Pre-fill form
        if (currentUser) {
            document.getElementById('fullName').value = currentUser.name || '';
            document.getElementById('email').value = currentUser.email || '';
        }
    } catch (error) {
        console.error('Error loading checkout summary:', error);
    }
}

async function handleCheckout(e) {
    e.preventDefault();

    const shippingAddress = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zip: document.getElementById('zip').value
    };

    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ shippingAddress, paymentMethod })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message);

        showOrderSuccessModal(data.order);
        document.getElementById('checkoutForm').reset();
        updateCartCount();
    } catch (error) {
        alert('Error placing order: ' + error.message);
    }
}

function showOrderSuccessModal(order) {
    document.getElementById('successTitle').textContent = 'Order Placed Successfully! 🎉';
    document.getElementById('successMessage').innerHTML = `
        <p>Thank you for your purchase!</p>
        <p>Order ID: <strong>${order.id}</strong></p>
        <p>Total: <strong>$${order.total.toFixed(2)}</strong></p>
        <p>Status: <strong>${order.status}</strong></p>
    `;
    successModal.classList.add('active');
}

// ============ ORDERS ============
async function loadOrders() {
    if (!authToken) return;

    try {
        const response = await fetch(`${API_URL}/orders`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        const orders = await response.json();
        const ordersList = document.getElementById('ordersList');

        if (orders.length === 0) {
            ordersList.innerHTML = '<p class="empty-message">No orders yet</p>';
            return;
        }

        ordersList.innerHTML = '';

        orders.forEach(order => {
            const orderCard = document.createElement('div');
            orderCard.className = 'order-card';
            
            const itemsHtml = order.items.map(item => 
                `<div class="order-item"><span>${item.name} x${item.quantity}</span><span>$${(item.price * item.quantity).toFixed(2)}</span></div>`
            ).join('');

            orderCard.innerHTML = `
                <div class="order-header">
                    <div>
                        <div class="order-id">Order #${order.id}</div>
                        <small>${new Date(order.createdAt).toLocaleDateString()}</small>
                    </div>
                    <div class="order-status">${order.status}</div>
                </div>
                <div class="order-items">
                    ${itemsHtml}
                </div>
                <div class="order-total">Total: $${order.total.toFixed(2)}</div>
                <div style="margin-top: 1rem; color: #6b7280; font-size: 0.9rem;">
                    <strong>Shipping:</strong> ${order.shippingAddress.address}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zip}
                </div>
            `;
            ordersList.appendChild(orderCard);
        });
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

// ============ UTILITIES ============
function showSuccessMessage(message) {
    const msg = document.createElement('div');
    msg.textContent = message;
    msg.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        z-index: 999;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 3000);
}

// Add animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
