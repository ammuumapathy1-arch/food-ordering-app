const API_URL = 'http://localhost:5000/api';
let currentUser = null;
let cart = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    updateCartCount();
    
    // Load restaurants on home page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        loadRestaurants();
    }
    
    // Load restaurant menu
    if (window.location.pathname.includes('restaurant-menu.html')) {
        loadRestaurantMenu();
    }
    
    // Load orders
    if (window.location.pathname.includes('orders.html')) {
        loadUserOrders();
    }
    
    // Setup login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Setup register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Setup logout
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) {
        logoutLink.addEventListener('click', handleLogout);
    }
});

// Check authentication
// Check authentication
function checkAuth() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
        currentUser = JSON.parse(user);
        
        const loginLink = document.getElementById('loginLink');
        const logoutLink = document.getElementById('logoutLink');
        const ordersLink = document.getElementById('ordersLink');
        const userName = document.getElementById('userName');
        
        if (loginLink) loginLink.style.display = 'none';
        if (logoutLink) logoutLink.style.display = 'block';
        if (ordersLink) ordersLink.style.display = 'block';
        if (userName) userName.textContent = currentUser.name;
    } else {
        const loginLink = document.getElementById('loginLink');
        const logoutLink = document.getElementById('logoutLink');
        const ordersLink = document.getElementById('ordersLink');
        const userName = document.getElementById('userName');
        
        if (loginLink) loginLink.style.display = 'block';
        if (logoutLink) logoutLink.style.display = 'none';
        if (ordersLink) ordersLink.style.display = 'none';
        if (userName) userName.textContent = '';
    }
}

// Handle Login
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
        
        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            alert('Login successful!');
            
            // Redirect to admin if admin user
            if (data.user.isAdmin) {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'index.html';
            }
        } else {
            alert(data.message || 'Login failed');
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed. Please try again.');
    }
}

// Handle Register
async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value;
    const address = document.getElementById('regAddress').value;
    const password = document.getElementById('regPassword').value;
    
    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, phone, address, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            alert('Registration successful!');
            window.location.href = 'index.html';
        } else {
            alert(data.message || 'Registration failed');
        }
    } catch (error) {
        console.error('Registration error:', error);
        alert('Registration failed. Please try again.');
    }
}

// Handle Logout
function handleLogout(e) {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    alert('Logged out successfully!');
    window.location.href = 'index.html';
}

// Load Restaurants
async function loadRestaurants() {
    try {
        const response = await fetch(`${API_URL}/restaurants`);
        const restaurants = await response.json();
        
        const restaurantList = document.getElementById('restaurantList');
        restaurantList.innerHTML = '';
        
        if (restaurants.length === 0) {
            restaurantList.innerHTML = '<p style="text-align:center; color:#999;">No restaurants available. Please check admin panel to add restaurants.</p>';
            return;
        }
        
        restaurants.forEach(restaurant => {
            const card = `
                <div class="restaurant-card" onclick="viewRestaurant('${restaurant._id}')">
                    <img src="${restaurant.image}" alt="${restaurant.name}">
                    <div class="restaurant-info">
                        <h3>${restaurant.name}</h3>
                        <p>${restaurant.description}</p>
                        <p style="color:#888; font-size:14px;">🍽️ ${restaurant.cuisine}</p>
                        <div class="restaurant-meta">
                            <span class="rating">⭐ ${restaurant.rating}</span>
                            <span>🕒 ${restaurant.deliveryTime}</span>
                            <span>💰 Min ₹${restaurant.minOrder}</span>
                        </div>
                    </div>
                </div>
            `;
            restaurantList.innerHTML += card;
        });
    } catch (error) {
        console.error('Error loading restaurants:', error);
        document.getElementById('restaurantList').innerHTML = '<p style="text-align:center; color:red;">Error loading restaurants</p>';
    }
}

// View Restaurant
function viewRestaurant(restaurantId) {
    window.location.href = `restaurant-menu.html?id=${restaurantId}`;
}

// Load Restaurant Menu
async function loadRestaurantMenu() {
    const urlParams = new URLSearchParams(window.location.search);
    const restaurantId = urlParams.get('id');
    
    if (!restaurantId) {
        alert('Restaurant not found');
        window.location.href = 'index.html';
        return;
    }
    
    try {
        // Load restaurant info
        const restResponse = await fetch(`${API_URL}/restaurants/${restaurantId}`);
        const restaurant = await restResponse.json();
        
        document.getElementById('restaurantInfo').innerHTML = `
            <img src="${restaurant.image}" alt="${restaurant.name}" style="width:100%; max-height:300px; object-fit:cover; border-radius:10px; margin-bottom:20px;">
            <h2>${restaurant.name}</h2>
            <p>${restaurant.description}</p>
            <div style="display:flex; gap:20px; margin-top:15px;">
                <span class="rating">⭐ ${restaurant.rating}</span>
                <span>🕒 ${restaurant.deliveryTime}</span>
                <span>🍽️ ${restaurant.cuisine}</span>
            </div>
        `;
        
        // Load menu items
        const menuResponse = await fetch(`${API_URL}/restaurants/${restaurantId}/menu`);
        const menuItems = await menuResponse.json();
        
        window.allMenuItems = menuItems; // Store for filtering
        displayMenuItems(menuItems);
        
    } catch (error) {
        console.error('Error loading menu:', error);
        alert('Error loading restaurant menu');
    }
}

// Display Menu Items
function displayMenuItems(items) {
    const menuList = document.getElementById('menuList');
    menuList.innerHTML = '';
    
    if (items.length === 0) {
        menuList.innerHTML = '<p style="text-align:center; color:#999;">No menu items available</p>';
        return;
    }
    
    items.forEach(item => {
        const categoryClass = item.category.toLowerCase().replace(' ', '-');
        const card = `
            <div class="menu-item" data-category="${item.category}">
                <img src="${item.image}" alt="${item.name}" onclick="viewDishDetails('${item._id}', '${item.restaurantId}')" style="cursor:pointer;">
                <div class="menu-item-info">
                    <h4 onclick="viewDishDetails('${item._id}', '${item.restaurantId}')" style="cursor:pointer;">${item.name}</h4>
                    <p>${item.description}</p>
                    <div class="menu-item-footer">
                        <span class="price">₹${item.price}</span>
                        <span class="category-badge ${categoryClass}">${item.category}</span>
                    </div>
                    <button class="btn-add-cart" onclick='event.stopPropagation(); addToCart(${JSON.stringify(item)})'>Add to Cart</button>
                </div>
            </div>
        `;
        menuList.innerHTML += card;
    });
}

function viewDishDetails(dishId, restaurantId) {
    window.location.href = `dish-details.html?id=${dishId}&restaurantId=${restaurantId}`;
}
// Filter Menu
function filterMenu(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter items
    if (category === 'All') {
        displayMenuItems(window.allMenuItems);
    } else {
        const filtered = window.allMenuItems.filter(item => item.category === category);
        displayMenuItems(filtered);
    }
}

// Add to Cart
function addToCart(item) {
    if (!currentUser) {
        alert('Please login to add items to cart');
        window.location.href = 'login.html';
        return;
    }
    
    // Get cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Check if item already in cart
    const existingItem = cart.find(cartItem => cartItem._id === item._id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    // Save cart
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    alert(`${item.name} added to cart!`);
}

// Update Cart Count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(elem => {
        elem.textContent = totalItems;
    });
}

// Search Restaurants
function searchRestaurants() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const restaurantCards = document.querySelectorAll('.restaurant-card');
    
    restaurantCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(searchInput)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Load User Orders
async function loadUserOrders() {
    if (!currentUser) {
        alert('Please login to view orders');
        window.location.href = 'login.html';
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/orders/user/${currentUser.id}`);
        const orders = await response.json();
        
        const ordersList = document.getElementById('ordersList');
        ordersList.innerHTML = '';
        
        if (orders.length === 0) {
            ordersList.innerHTML = '<div class="empty-cart"><h3>No orders yet</h3><p>Start ordering delicious food!</p></div>';
            return;
        }
        
        orders.forEach(order => {
            const statusClass = order.status.toLowerCase().replace(/ /g, '-');
            const orderDate = new Date(order.orderDate).toLocaleString();
            
            let itemsHTML = '';
            order.items.forEach(item => {
                itemsHTML += `
                    <div class="order-item">
                        <span>${item.name} x ${item.quantity}</span>
                        <span>₹${item.price * item.quantity}</span>
                    </div>
                `;
            });
            
            const card = `
                <div class="order-card">
                    <div class="order-header">
                        <div>
                            <h3>Order #${order._id.substring(0, 8)}</h3>
                            <p style="color:#888; font-size:14px;">${orderDate}</p>
                            <p style="color:#888; font-size:14px;">🏪 ${order.restaurantId.name}</p>
                        </div>
                        <span class="order-status ${statusClass}">${order.status}</span>
                    </div>
                    <div class="order-items">
                        ${itemsHTML}
                    </div>
                    <div class="order-footer">
                        <div>
                            <p style="font-size:14px; color:#666;">📍 ${order.deliveryAddress}</p>
                            <p style="font-size:14px; color:#666;">💳 ${order.paymentMethod}</p>
                        </div>
                        <span class="order-total">₹${order.totalAmount}</span>
                    </div>
                </div>
            `;
            ordersList.innerHTML += card;
        });
    } catch (error) {
        console.error('Error loading orders:', error);
        document.getElementById('ordersList').innerHTML = '<p style="text-align:center; color:red;">Error loading orders</p>';
    }
}