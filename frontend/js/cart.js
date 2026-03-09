const API_URL = 'http://localhost:5000/api';
let currentUser = null;

document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    loadCart();
    updateCartCount();
    
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) {
        logoutLink.addEventListener('click', handleLogout);
    }
});

function checkAuth() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
        currentUser = JSON.parse(user);
        document.getElementById('loginLink').style.display = 'none';
        document.getElementById('logoutLink').style.display = 'block';
        document.getElementById('ordersLink').style.display = 'block';
        document.getElementById('userName').textContent = currentUser.name;
        
        // Pre-fill delivery address
        const deliveryAddressField = document.getElementById('deliveryAddress');
        if (deliveryAddressField && currentUser.address) {
            deliveryAddressField.value = currentUser.address;
        }
    } else {
        alert('Please login to view cart');
        window.location.href = 'login.html';
    }
}

function handleLogout(e) {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    alert('Logged out successfully!');
    window.location.href = 'index.html';
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><h3>Your cart is empty</h3><p>Add some delicious items!</p><a href="index.html" class="btn-primary" style="display:inline-block; margin-top:20px; text-decoration:none;">Browse Restaurants</a></div>';
        updateSummary(0, 0, 0);
        return;
    }
    
    cartItems.innerHTML = '';
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        const categoryClass = item.category.toLowerCase().replace(' ', '-');
        
        const cartItemHTML = `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <span class="category-badge ${categoryClass}">${item.category}</span>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                    <p style="font-size:18px; font-weight:bold; color:#667eea; margin:10px 0;">₹${itemTotal}</p>
                    <button class="btn-remove" onclick="removeItem(${index})">Remove</button>
                </div>
            </div>
        `;
        
        cartItems.innerHTML += cartItemHTML;
    });
    
    calculateTotal();
}

function updateQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    cart[index].quantity += change;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const itemName = cart[index].name;
    
    if (confirm(`Remove ${itemName} from cart?`)) {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

function calculateTotal() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 40;
    const gst = subtotal * 0.05; // 5% GST
    const total = subtotal + deliveryFee + gst;
    
    updateSummary(subtotal, gst, total);
}

function updateSummary(subtotal, gst, total) {
    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('gst').textContent = `₹${gst.toFixed(2)}`;
    document.getElementById('total').textContent = `₹${total.toFixed(2)}`;
}

async function placeOrder() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const deliveryAddress = document.getElementById('deliveryAddress').value.trim();
    const paymentMethod = document.getElementById('paymentMethod').value;
    
    if (!deliveryAddress) {
        alert('Please enter delivery address');
        return;
    }
    
    // Get restaurant ID from first item
    const restaurantId = cart[0].restaurantId;
    
    // Calculate total
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 40;
    const gst = subtotal * 0.05;
    const totalAmount = subtotal + deliveryFee + gst;
    
    // Prepare order data
    const orderData = {
    userId: currentUser.id,
    user: currentUser.id,      
    restaurantId: restaurantId,
        items: cart.map(item => ({
            menuItemId: item._id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        totalAmount: totalAmount,
        deliveryAddress: deliveryAddress,
        paymentMethod: paymentMethod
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
            alert('Order placed successfully! 🎉');
            localStorage.removeItem('cart');
            window.location.href = 'orders.html';
        } else {
            alert(data.message || 'Failed to place order');
        }
    } catch (error) {
        console.error('Error placing order:', error);
        alert('Failed to place order. Please try again.');
    }
}