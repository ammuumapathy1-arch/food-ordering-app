const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User'); 
const auth = require('../middleware/auth');
const { sendOrderConfirmation } = require('../emailService');
// Create order
router.post('/', async (req, res) => {
  try {
    const orderData = {
      ...req.body,
      user: req.body.userId  // Add user field from userId
    };
    const order = new Order(orderData);
    await order.save();
    // Send confirmation email
        console.log('📧 Attempting to send email...');
        console.log('Order user ID:', order.user);
        try {
            const user = await User.findById(order.userId);
            console.log('User found:', user ? user.email : 'NO USER');
            if (user) {
                console.log('Sending email to:', user.email);
                await sendOrderConfirmation({
                    userEmail: user.email,
                    userName: user.name,
                    orderId: order._id,
                    items: order.items,
                    total: order.totalAmount,
                    address: order.deliveryAddress,
                    paymentMethod: order.paymentMethod
                });
                console.log('✅ Email sent successfully!');
            } else {
                console.log('❌ User not found in database');
            }
        } catch (emailError) {
            console.error('❌ Email sending failed:', emailError);
        }
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user orders
router.get('/user/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .populate('restaurantId')
      .sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all orders (Admin)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('userId')
      .populate('restaurantId')
      .sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update order status (Admin)
router.patch('/:id/status', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json({ message: 'Order status updated', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;