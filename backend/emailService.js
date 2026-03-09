const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Send order confirmation email
async function sendOrderConfirmation(orderDetails) {
    const { userEmail, userName, orderId, items, total, address, paymentMethod } = orderDetails;
    
    // Create items list
    const itemsList = items.map(item => 
        `- ${item.name} x${item.quantity} - ₹${item.price * item.quantity}`
    ).join('\n');
    
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: userEmail,
        subject: `Order Confirmation #${orderId} - FoodHub`,
        text: `
Hi ${userName},

Thank you for your order! Your order has been placed successfully.

Order Details:
--------------
Order ID: #${orderId}
Status: Pending

Items Ordered:
${itemsList}

Total Amount: ₹${total}

Delivery Address:
${address}

Payment Method: ${paymentMethod}

You can track your order status by logging into your account.

Thank you for choosing FoodHub!

Best regards,
FoodHub Team
        `,
        html: `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border: 1px solid #ddd; }
        .order-details { background: white; padding: 20px; margin: 20px 0; border-radius: 5px; }
        .item { padding: 10px 0; border-bottom: 1px solid #eee; }
        .total { font-size: 18px; font-weight: bold; color: #667eea; margin-top: 20px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🍟Eatup</h1>
            <h2>Order Confirmation</h2>
        </div>
        <div class="content">
            <p>Hi <strong>${userName}</strong>,</p>
            <p>Thank you for your order! Your order has been placed successfully.</p>
            
            <div class="order-details">
                <h3>Order Details</h3>
                <p><strong>Order ID:</strong> #${orderId}</p>
                <p><strong>Status:</strong> <span style="color: orange;">⏳ Pending</span></p>
                
                <h4>Items Ordered:</h4>
                ${items.map(item => `
                    <div class="item">
                        ${item.name} x${item.quantity} - <strong>₹${item.price * item.quantity}</strong>
                    </div>
                `).join('')}
                
                <p class="total">Total Amount: ₹${total}</p>
                
                <h4>Delivery Address:</h4>
                <p>${address}</p>
                
                <p><strong>Payment Method:</strong> ${paymentMethod}</p>
            </div>
            
            <p>You can track your order status by logging into your account at <a href="http://localhost:5500">FoodHub</a></p>
            
            <p>Thank you for choosing FoodHub!</p>
        </div>
        <div class="footer">
            <p>Best regards,<br>FoodHub Team</p>
            <p>This is an automated email. Please do not reply.</p>
        </div>
    </div>
</body>
</html>
        `
    };
    
    try {
        await transporter.sendMail(mailOptions);
        console.log('✅ Order confirmation email sent to:', userEmail);
        return true;
    } catch (error) {
        console.error('❌ Error sending email:', error);
        return false;
    }
}

module.exports = { sendOrderConfirmation };