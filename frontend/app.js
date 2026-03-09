// Configuration
const API_URL = 'http://localhost:5000/api';
let currentUser = null;
let currentRestaurant = null;
let cart = [];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadRestaurants();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    document.getElementById('loginBtn').addEventListener('click', openLoginModal);
    document.getElementById('cartBtn').addEventListener('click', showCart);
    document.getElementById('ordersBtn').addEventListener('click', showOrders);
    document.getElementById('logoutBtn').addEventListener('click', logout);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
}

// Authentication
function checkAuth() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
        currentUser = JSON.parse(user);
        updateUIForLoggedInUser();
    }
}

function updateUIForLoggedInUser() {
    document.getElementById('loginBtn').style.display = 'none';
    document.getElementById('ordersBtn').style.display = 'block';
    document.getElementById('logoutBtn').style.display = 'block';
}

function updateUIForLoggedOutUser() {
    document.getElementById('loginBtn').style.display = 'block';
    document.getElementById('ordersBtn').style.display = 'none';
    document.getElementById('logoutBtn').style.display = 'none';
}

function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

function showLoginForm() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('modalTitle').textContent = 'Login';
}

function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('modalTitle').textContent = 'Register';
}

async function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            currentUser = data.user;
            updateUIForLoggedInUser();
            closeLoginModal();
            alert('Login successful!');
        } else {
            alert(data.error || 'Login failed');
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('An error occurred. Please try again.');
    }
}

async function register() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const phone = document.getElementById('registerPhone').value;
    const address = document.getElementById('registerAddress').value;
    const city = document.getElementById('registerCity').value;
    const pincode = document.getElementById('registerPincode').value;

    if (!name || !email || !password || !phone) {
        alert('Please fill in all required fields');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, phone, address, city, pincode })
        });

        const data = await response.json();

        if (response.ok) {
            alert('Registration successful! Please login.');
            showLoginForm();
            document.getElementById('loginEmail').value = email;
        } else {
            alert(data.error || 'Registration failed');
        }
    } catch (error) {
        console.error('Registration error:', error);
        alert('An error occurred. Please try again.');
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    currentUser = null;
    cart = [];
    updateUIForLoggedOutUser();
    updateCartCount();
    showHome();
    alert('Logged out successfully');
}

// Restaurants
async function loadRestaurants() {
    try {
        const response = await fetch(`${API_URL}/restaurants`);
        const restaurants = await response.json();
        displayRestaurants(restaurants);
    } catch (error) {
        console.error('Error loading restaurants:', error);
    }
}

function displayRestaurants(restaurants) {
    const container = document.getElementById('restaurantsList');
    container.innerHTML = '';

    if (restaurants.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-utensils"></i>
                <h3>No restaurants found</h3>
            </div>
        `;
        return;
    }

    restaurants.forEach(restaurant => {
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.onclick = () => showRestaurant(restaurant.restaurant_id);
        
        card.innerHTML = `
            <img src="${restaurant.image_url}" alt="${restaurant.name}" class="restaurant-image">
            <div class="restaurant-info">
                <div class="restaurant-name">${restaurant.name}</div>
                <div class="restaurant-cuisine">${restaurant.cuisine_type}</div>
                <div class="restaurant-meta">
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        ${restaurant.rating}
                    </div>
                    <div class="delivery-time">
                        <i class="fas fa-clock"></i>
                        ${restaurant.delivery_time}
                    </div>
                    <div class="cost">₹${restaurant.cost_for_two} for two</div>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

async function showRestaurant(restaurantId) {
    try {
        // Fetch restaurant details
        const restaurantResponse = await fetch(`${API_URL}/restaurants/${restaurantId}`);
        currentRestaurant = await restaurantResponse.json();

        // Fetch menu items
        const menuResponse = await fetch(`${API_URL}/menu/${restaurantId}`);
        const menuItems = await menuResponse.json();

        displayRestaurantDetails(currentRestaurant, menuItems);
        showPage('restaurantPage');
    } catch (error) {
        console.error('Error loading restaurant:', error);
    }
}

function displayRestaurantDetails(restaurant, menuItems) {
    const detailsContainer = document.getElementById('restaurantDetails');
    detailsContainer.innerHTML = `
        <div class="restaurant-header">
            <h1>${restaurant.name}</h1>
            <p>${restaurant.description}</p>
            <div class="restaurant-details-meta">
                <div class="meta-item">
                    <i class="fas fa-star"></i>
                    <span>${restaurant.rating} Rating</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-utensils"></i>
                    <span>${restaurant.cuisine_type}</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-clock"></i>
                    <span>${restaurant.delivery_time}</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-rupee-sign"></i>
                    <span>₹${restaurant.cost_for_two} for two</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${restaurant.address}</span>
                </div>
            </div>
        </div>
    `;

    const menuContainer = document.getElementById('menuItems');
    menuContainer.innerHTML = '';

    if (menuItems.length === 0) {
        menuContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-drumstick-bite"></i>
                <h3>No menu items available</h3>
            </div>
        `;
        return;
    }

    menuItems.forEach(item => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-item';
        
        menuCard.innerHTML = `
            <div class="menu-item-header">
                <div class="menu-item-name">${item.name}</div>
                <div class="veg-indicator ${item.is_veg ? 'veg' : 'non-veg'}"></div>
            </div>
            <div class="menu-item-description">${item.description || ''}</div>
            <div class="menu-item-footer">
                <div class="menu-item-price">₹${item.price}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${item.item_id}, '${item.name}', ${item.price}, '${item.image_url}', ${restaurant.restaurant_id}, '${restaurant.name}')">
                    Add to Cart
                </button>
            </div>
        `;
        
        menuContainer.appendChild(menuCard);
    });
}

// Cart Management
function addToCart(itemId, name, price, imageUrl, restaurantId, restaurantName) {
    if (!currentUser) {
        alert('Please login to add items to cart');
        openLoginModal();
        return;
    }

    // Check if cart has items from different restaurant
    if (cart.length > 0 && cart[0].restaurant_id !== restaurantId) {
        if (!confirm('Your cart contains items from another restaurant. Do you want to clear the cart and add this item?')) {
            return;
        }
        cart = [];
    }

    const existingItem = cart.find(item => item.item_id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            item_id: itemId,
            name: name,
            price: price,
            image_url: imageUrl,
            restaurant_id: restaurantId,
            restaurant_name: restaurantName,
            quantity: 1
        });
    }

    updateCartCount();
    alert('Item added to cart!');
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
}

function showCart() {
    displayCart();
    showPage('cartPage');
}

function displayCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add items from restaurants to get started</p>
            </div>
        `;
        updateCartSummary();
        return;
    }

    cartItemsContainer.innerHTML = '';
    
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <img src="${item.image_url}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-restaurant">${item.restaurant_name}</div>
                <div class="cart-item-price">₹${item.price}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });

    updateCartSummary();
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    updateCartCount();
    displayCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    displayCart();
}

function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const deliveryFee = cart.length > 0 ? 40 : 0;
    const taxes = subtotal * 0.05; // 5% tax
    const total = subtotal + deliveryFee + taxes;

    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('deliveryFee').textContent = `₹${deliveryFee.toFixed(2)}`;
    document.getElementById('taxes').textContent = `₹${taxes.toFixed(2)}`;
    document.getElementById('total').textContent = `₹${total.toFixed(2)}`;
}

// Checkout
function proceedToCheckout() {
    if (!currentUser) {
        alert('Please login to place an order');
        openLoginModal();
        return;
    }

    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }

    document.getElementById('deliveryAddress').value = currentUser.address || '';
    document.getElementById('checkoutModal').classList.add('active');
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.remove('active');
}

async function placeOrder() {
    const deliveryAddress = document.getElementById('deliveryAddress').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if (!deliveryAddress) {
        alert('Please enter delivery address');
        return;
    }

    const orderData = {
        restaurantId: cart[0].restaurant_id,
        deliveryAddress: deliveryAddress,
        paymentMethod: paymentMethod,
        items: cart.map(item => ({
            item_id: item.item_id,
            quantity: item.quantity,
            price: item.price
        }))
    };

    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(orderData)
        });

        const data = await response.json();

        if (response.ok) {
            alert('Order placed successfully!');
            cart = [];
            updateCartCount();
            closeCheckoutModal();
            showOrders();
        } else {
            alert(data.error || 'Failed to place order');
        }
    } catch (error) {
        console.error('Order error:', error);
        alert('An error occurred. Please try again.');
    }
}

// Orders
async function showOrders() {
    if (!currentUser) {
        alert('Please login to view orders');
        openLoginModal();
        return;
    }

    try {
        const response = await fetch(`${API_URL}/orders`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });

        const orders = await response.json();
        displayOrders(orders);
        showPage('ordersPage');
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

function displayOrders(orders) {
    const container = document.getElementById('ordersList');
    
    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-receipt"></i>
                <h3>No orders yet</h3>
                <p>Start ordering from your favorite restaurants</p>
            </div>
        `;
        return;
    }

    container.innerHTML = '';
    
    orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        
        const orderDate = new Date(order.order_date).toLocaleString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        orderCard.innerHTML = `
            <div class="order-header">
                <div>
                    <div class="order-restaurant">${order.restaurant_name}</div>
                    <div style="color: #666; font-size: 14px;">Order #${order.order_id}</div>
                </div>
                <span class="order-status ${order.status.toLowerCase().replace(' ', '-')}">${order.status}</span>
            </div>
            <div class="order-items">
                <i class="fas fa-map-marker-alt"></i> ${order.delivery_address}
            </div>
            <div class="order-items">
                <i class="fas fa-calendar"></i> ${orderDate}
            </div>
            <div class="order-footer">
                <div class="order-total">₹${parseFloat(order.total_amount).toFixed(2)}</div>
                <div style="color: #666; font-size: 14px;">
                    <i class="fas fa-credit-card"></i> ${order.payment_method}
                </div>
            </div>
        `;
        
        container.appendChild(orderCard);
    });
}

// Search
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    
    if (query === '') {
        loadRestaurants();
        return;
    }

    searchRestaurants(query);
}

async function searchRestaurants(query) {
    try {
        const response = await fetch(`${API_URL}/restaurants/search/${query}`);
        const restaurants = await response.json();
        displayRestaurants(restaurants);
    } catch (error) {
        console.error('Search error:', error);
    }
}

// Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function showHome() {
    loadRestaurants();
    showPage('homePage');
}

// Close modals on outside click
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const checkoutModal = document.getElementById('checkoutModal');
    
    if (event.target === loginModal) {
        closeLoginModal();
    }
    if (event.target === checkoutModal) {
        closeCheckoutModal();
    }
}