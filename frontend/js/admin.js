const API_URL = 'http://localhost:5000/api';
let currentUser = null;
let allRestaurants = [];

document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuth();
    loadRestaurantsAdmin();
    loadAllOrders();
    
    // Setup forms
    document.getElementById('restaurantForm').addEventListener('submit', addRestaurant);
    document.getElementById('menuItemForm').addEventListener('submit', addMenuItem);
    
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) {
        logoutLink.addEventListener('click', handleLogout);
    }
});

function checkAdminAuth() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (!token || !user) {
        alert('Please login as admin');
        window.location.href = 'login.html';
        return;
    }
    
    currentUser = JSON.parse(user);
    
    // Check if admin (for demo, we'll allow all users)
    // In real app, check currentUser.isAdmin === true
}

function handleLogout(e) {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    alert('Logged out successfully!');
    window.location.href = 'index.html';
}

// Tab Management
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
    
    // Load data based on tab
    if (tabName === 'restaurants') {
        loadRestaurantsAdmin();
    } else if (tabName === 'menu') {
        loadMenuItemsAdmin();
        loadRestaurantDropdown();
    } else if (tabName === 'orders') {
        loadAllOrders();
    }
}

// Restaurant Management
function showAddRestaurantForm() {
    document.getElementById('addRestaurantForm').style.display = 'block';
}

function hideAddRestaurantForm() {
    document.getElementById('addRestaurantForm').style.display = 'none';
    document.getElementById('restaurantForm').reset();
}

async function addRestaurant(e) {
    e.preventDefault();
    
    const restaurantData = {
        name: document.getElementById('restName').value,
        description: document.getElementById('restDesc').value,
        image: document.getElementById('restImage').value,
        cuisine: document.getElementById('restCuisine').value,
        rating: parseFloat(document.getElementById('restRating').value) || 4.0,
        deliveryTime: document.getElementById('restDeliveryTime').value || '30-40 mins',
        minOrder: 0
    };
    
    try {
        const response = await fetch(`${API_URL}/restaurants`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(restaurantData)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            alert('Restaurant added successfully!');
            hideAddRestaurantForm();
            loadRestaurantsAdmin();
        } else {
            alert(data.message || 'Failed to add restaurant');
        }
    } catch (error) {
        console.error('Error adding restaurant:', error);
        alert('Failed to add restaurant');
    }
}

async function loadRestaurantsAdmin() {
    try {
        const response = await fetch(`${API_URL}/restaurants`);
        const restaurants = await response.json();
        
        allRestaurants = restaurants;
        
        const restaurantsList = document.getElementById('restaurantsList');
        restaurantsList.innerHTML = '';
        
        if (restaurants.length === 0) {
            restaurantsList.innerHTML = '<p style="text-align:center; color:#999;">No restaurants added yet</p>';
            return;
        }
        
        restaurants.forEach(restaurant => {
            const item = `
                <div class="admin-item">
                    <div class="admin-item-info">
                        <h4>${restaurant.name}</h4>
                        <p>${restaurant.cuisine} • ⭐ ${restaurant.rating} • ${restaurant.deliveryTime}</p>
                    </div>
                    <div class="admin-item-actions">
                        <button class="btn-delete" onclick="deleteRestaurant('${restaurant._id}')">Delete</button>
                    </div>
                </div>
            `;
            restaurantsList.innerHTML += item;
        });
    } catch (error) {
        console.error('Error loading restaurants:', error);
    }
}

async function deleteRestaurant(id) {
    if (!confirm('Delete this restaurant? This will also delete all menu items.')) return;
    
    try {
        const response = await fetch(`${API_URL}/restaurants/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('Restaurant deleted!');
            loadRestaurantsAdmin();
        } else {
            alert('Failed to delete restaurant');
        }
    } catch (error) {
        console.error('Error deleting restaurant:', error);
        alert('Failed to delete restaurant');
    }
}

// Menu Item Management
function showAddMenuForm() {
    document.getElementById('addMenuForm').style.display = 'block';
}

function hideAddMenuForm() {
    document.getElementById('addMenuForm').style.display = 'none';
    document.getElementById('menuItemForm').reset();
}

async function loadRestaurantDropdown() {
    const dropdown = document.getElementById('menuRestaurant');
    dropdown.innerHTML = '<option value="">Select Restaurant</option>';
    
    allRestaurants.forEach(restaurant => {
        dropdown.innerHTML += `<option value="${restaurant._id}">${restaurant.name}</option>`;
    });
}

async function addMenuItem(e) {
    e.preventDefault();
    
    const restaurantId = document.getElementById('menuRestaurant').value;
    
    if (!restaurantId) {
        alert('Please select a restaurant');
        return;
    }
    
    const menuData = {
        name: document.getElementById('menuName').value,
        description: document.getElementById('menuDesc').value,
        price: parseFloat(document.getElementById('menuPrice').value),
        image: document.getElementById('menuImage').value,
        category: document.getElementById('menuCategory').value
    };
    
    try {
        const response = await fetch(`${API_URL}/restaurants/${restaurantId}/menu`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(menuData)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            alert('Menu item added successfully!');
            hideAddMenuForm();
            loadMenuItemsAdmin();
        } else {
            alert(data.message || 'Failed to add menu item');
        }
    } catch (error) {
        console.error('Error adding menu item:', error);
        alert('Failed to add menu item');
    }
}

async function loadMenuItemsAdmin() {
    const menuItemsList = document.getElementById('menuItemsList');
    menuItemsList.innerHTML = '<p style="text-align:center;">Loading menu items...</p>';
    
    try {
        let allMenuItems = [];
        
        // Load menu items for each restaurant
        for (const restaurant of allRestaurants) {
            const response = await fetch(`${API_URL}/restaurants/${restaurant._id}/menu`);
            const items = await response.json();
            
            items.forEach(item => {
                item.restaurantName = restaurant.name;
            });
            
            allMenuItems = [...allMenuItems, ...items];
        }
        
        menuItemsList.innerHTML = '';
        
        if (allMenuItems.length === 0) {
            menuItemsList.innerHTML = '<p style="text-align:center; color:#999;">No menu items added yet</p>';
            return;
        }
        
        allMenuItems.forEach(item => {
            const adminItem = `
                <div class="admin-item">
                    <div class="admin-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.restaurantName} • ${item.category} • ₹${item.price}</p>
                    </div>
                </div>
            `;
            menuItemsList.innerHTML += adminItem;
        });
    } catch (error) {
        console.error('Error loading menu items:', error);
        menuItemsList.innerHTML = '<p style="text-align:center; color:red;">Error loading menu items</p>';
    }
}

// Order Management
async function loadAllOrders() {
    try {
        const response = await fetch(`${API_URL}/orders`);
        const orders = await response.json();
        
        const adminOrdersList = document.getElementById('adminOrdersList');
        adminOrdersList.innerHTML = '';
        
        if (orders.length === 0) {
            adminOrdersList.innerHTML = '<p style="text-align:center; color:#999;">No orders yet</p>';
            return;
        }
        
        orders.forEach(order => {
            const statusClass = order.status.toLowerCase().replace(/ /g, '-');
            const orderDate = new Date(order.orderDate).toLocaleString();
            
            let itemsHTML = '';
            order.items.forEach(item => {
                itemsHTML += `<p style="font-size:14px; color:#666;">• ${item.name} x ${item.quantity}</p>`;
            });
            
            const orderCard = `
                <div class="admin-item" style="flex-direction:column; align-items:flex-start;">
                    <div style="display:flex; justify-content:space-between; width:100%; margin-bottom:15px;">
                        <div>
                            <h4>Order #${order._id.substring(0, 8)}</h4>
                            <p style="font-size:14px; color:#888;">${orderDate}</p>
                            <p style="font-size:14px; color:#888;">Customer: ${order.userId.name}</p>
                            <p style="font-size:14px; color:#888;">Restaurant: ${order.restaurantId.name}</p>
                        </div>
                        <div style="text-align:right;">
                            <span class="order-status ${statusClass}">${order.status}</span>
                            <p style="font-size:20px; font-weight:bold; color:#667eea; margin-top:10px;">₹${order.totalAmount}</p>
                        </div>
                    </div>
                    <div style="margin-bottom:15px;">
                        ${itemsHTML}
                    </div>
                    <div>
                        <p style="font-size:14px; color:#666;">📍 ${order.deliveryAddress}</p>
                        <p style="font-size:14px; color:#666;">💳 ${order.paymentMethod}</p>
                    </div>
                    <div style="margin-top:15px;">
                        <label style="font-size:14px; margin-right:10px;">Update Status:</label>
                        <select onchange="updateOrderStatus('${order._id}', this.value)" style="padding:5px 10px; border-radius:5px; border:1px solid #ddd;">
                            <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                            <option value="Confirmed" ${order.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
                            <option value="Preparing" ${order.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
                            <option value="Out for Delivery" ${order.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
                            <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                            <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </div>
                </div>
            `;
            
            adminOrdersList.innerHTML += orderCard;
        });
    } catch (error) {
        console.error('Error loading orders:', error);
        document.getElementById('adminOrdersList').innerHTML = '<p style="text-align:center; color:red;">Error loading orders</p>';
    }
}

async function updateOrderStatus(orderId, newStatus) {
    try {
        const response = await fetch(`${API_URL}/orders/${orderId}/status`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        
        if (response.ok) {
            alert('Order status updated!');
            loadAllOrders();
        } else {
            alert('Failed to update order status');
        }
    } catch (error) {
        console.error('Error updating order status:', error);
        alert('Failed to update order status');
    }
}