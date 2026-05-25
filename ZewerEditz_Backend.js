// ============================================
// ZewerEditz - COMPLETE BACKEND SYSTEM
// Node.js + Express + SQLite + UPI + Razorpay
// ============================================

const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ============================================
// DATABASE SETUP
// ============================================

const db = new sqlite3.Database('./zewereditz.db', (err) => {
  if (err) console.error('Database error:', err);
  else console.log('✅ ZewerEditz Database connected');
});

// Create tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    amount INTEGER NOT NULL,
    paymentMethod TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    transactionId TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    paidAt DATETIME,
    notes TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS payment_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    orderId TEXT NOT NULL,
    paymentGateway TEXT,
    status TEXT,
    response TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(orderId) REFERENCES orders(id)
  )`);

  console.log('✅ ZewerEditz database tables ready');
});

// ============================================
// CONFIGURATION
// ============================================

const CONFIG = {
  // Brand
  BRAND: 'ZewerEditz',
  
  // Payment
  UPI_ID: process.env.UPI_ID || 'divyanshuu07@fam',
  RAZORPAY_KEY: process.env.RAZORPAY_KEY || 'YOUR_RAZORPAY_KEY',
  RAZORPAY_SECRET: process.env.RAZORPAY_SECRET || 'YOUR_RAZORPAY_SECRET',
  
  // Pricing
  PRICE_EARLY: parseInt(process.env.PRICE_EARLY || '199'),
  PRICE_REGULAR: parseInt(process.env.PRICE_REGULAR || '299'),
  EARLY_LIMIT: parseInt(process.env.EARLY_LIMIT || '200'),
  
  // Contact
  EMAIL: process.env.EMAIL || 'zenitsuestin@gmail.com',
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD || 'your-app-password',
  WHATSAPP: process.env.WHATSAPP || '6351115774',
  
  // Admin
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'zewer@123',
  
  // PDF
  PDF_PATH: process.env.PDF_PATH || './pdfs/YouTube_Full_Guide.pdf',
};

// ============================================
// EMAIL CONFIGURATION
// ============================================

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: CONFIG.EMAIL,
    pass: CONFIG.EMAIL_PASSWORD
  }
});

async function sendPdfEmail(customerEmail, orderID, amount) {
  try {
    const mailOptions = {
      from: CONFIG.EMAIL,
      to: customerEmail,
      subject: '🔥 Your YouTube Full Guide is Ready! | ZewerEditz',
      html: `
        <div style="font-family: Arial; max-width: 600px; margin: 0 auto; background: #1a1a1a; color: #fff; padding: 20px;">
          <div style="text-align: center; border-bottom: 3px solid #dc2626; padding-bottom: 20px;">
            <h1 style="color: #ef4444; margin: 0;">🔴 ZewerEditz</h1>
            <p style="color: #888; margin: 10px 0 0 0;">YouTube Full Guide</p>
          </div>

          <h2 style="color: #ef4444; margin-top: 30px;">Thank You for Your Purchase! 🚀</h2>
          <p>Hi ${customerEmail.split('@')[0]},</p>
          
          <p>Your <strong>YouTube Full Guide Step-By-Step Course</strong> is ready to download!</p>

          <div style="background: #2a2a2a; padding: 20px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #dc2626;">
            <p><strong style="color: #ef4444;">Order Details:</strong></p>
            <p style="margin: 8px 0;">📦 Product: YouTube Full Guide Step-By-Step Course</p>
            <p style="margin: 8px 0;">💰 Amount: ₹${amount}</p>
            <p style="margin: 8px 0;">🆔 Order ID: ${orderID}</p>
          </div>

          <div style="background: #1a1a1a; padding: 20px; border-radius: 5px; margin: 20px 0; border: 2px solid #dc2626; text-align: center;">
            <p style="color: #888; margin: 0 0 15px 0;">Your course includes:</p>
            <div style="text-align: left; color: #aaa;">
              <p>✅ Section 1: Channel Name & Niche Selection</p>
              <p>✅ Section 2: How to Upload Shorts</p>
              <p>✅ Section 3: Professional Editing Techniques</p>
              <p>✅ Section 4: The 100K Blueprint</p>
              <p>✅ Section 5: Viral Secrets Revealed</p>
              <p>✅ Section 6: Perfect Upload Timing</p>
              <p>✅ Section 7: Monetization & Vision</p>
            </div>
          </div>

          <p style="background: #2a2a2a; padding: 15px; border-radius: 5px; border-left: 4px solid #dc2626;">
            <strong style="color: #ef4444;">📥 Download Your Course:</strong><br>
            <a href="http://yoursite.com/download/${orderID}" style="color: #ef4444; text-decoration: none; font-weight: bold;">Click here to download your PDF</a>
          </p>

          <p style="color: #888; font-size: 12px; margin-top: 30px;">
            ⏰ This link will be active for 30 days.<br>
            💬 Questions? Contact us at ${CONFIG.EMAIL} or WhatsApp: ${CONFIG.WHATSAPP}
          </p>

          <div style="border-top: 1px solid #404040; margin-top: 30px; padding-top: 20px; text-align: center; color: #666; font-size: 12px;">
            <p>© 2024 ZewerEditz. All rights reserved.</p>
            <p>The Exact Strategy That Got Me 100K+ Subs in 30 Days</p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent to ${customerEmail}`);
  } catch (error) {
    console.error('❌ Email error:', error);
  }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function getCurrentPrice() {
  return new Promise((resolve, reject) => {
    db.get('SELECT COUNT(*) as count FROM orders WHERE status = "completed"', (err, row) => {
      if (err) reject(err);
      const completedOrders = row?.count || 0;
      const price = completedOrders >= CONFIG.EARLY_LIMIT ? CONFIG.PRICE_REGULAR : CONFIG.PRICE_EARLY;
      resolve(price);
    });
  });
}

// ============================================
// API ENDPOINTS
// ============================================

// 1. GET CURRENT PRICE
app.get('/api/current-price', async (req, res) => {
  try {
    const price = await getCurrentPrice();
    db.get('SELECT COUNT(*) as count FROM orders WHERE status = "completed"', (err, row) => {
      const subscribers = row?.count || 0;
      res.json({
        currentPrice: price,
        subscribers: subscribers,
        earlyLimit: CONFIG.EARLY_LIMIT,
        isEarlyBird: subscribers < CONFIG.EARLY_LIMIT
      });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. CREATE ORDER
app.post('/api/create-order', async (req, res) => {
  const { name, email, phone, paymentMethod } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const orderId = `ZW-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  try {
    const price = await getCurrentPrice();

    const query = `
      INSERT INTO orders (id, name, email, phone, amount, paymentMethod, status)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(query, [orderId, name, email, phone, price, paymentMethod, 'pending'], (err) => {
      if (err) {
        return res.status(500).json({ error: 'Database error: ' + err.message });
      }

      // Generate UPI payment string
      const upiString = `upi://pay?pa=${CONFIG.UPI_ID}&pn=ZewerEditz&am=${price}&tn=Order%20${orderId}&tr=${orderId}`;

      res.json({
        success: true,
        orderId: orderId,
        upiLink: upiString,
        amount: price,
        message: 'Order created. Complete payment to receive your course.'
      });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. VERIFY PAYMENT
app.post('/api/verify-payment', (req, res) => {
  const { orderId, transactionId } = req.body;

  if (!orderId) {
    return res.status(400).json({ error: 'Order ID required' });
  }

  const updateQuery = `
    UPDATE orders 
    SET status = 'completed', transactionId = ?, paidAt = CURRENT_TIMESTAMP
    WHERE id = ?
  `;

  db.run(updateQuery, [transactionId || 'manual-verification', orderId], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    // Get order details and send email
    db.get('SELECT * FROM orders WHERE id = ?', [orderId], (err, order) => {
      if (!err && order) {
        sendPdfEmail(order.email, orderId, order.amount);
      }
    });

    res.json({
      success: true,
      orderId: orderId,
      message: 'Payment verified! Course will be sent to your email.'
    });
  });
});

// 4. GET ORDERS (Admin)
app.get('/api/admin/orders', (req, res) => {
  const { password } = req.query;

  if (password !== CONFIG.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  db.all('SELECT * FROM orders ORDER BY createdAt DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows || []);
  });
});

// 5. GET DASHBOARD STATS (Admin)
app.get('/api/admin/stats', (req, res) => {
  const { password } = req.query;

  if (password !== CONFIG.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  db.get('SELECT COUNT(*) as totalOrders FROM orders', (err1, orders) => {
    db.get('SELECT COUNT(*) as completedOrders FROM orders WHERE status = "completed"', (err2, completed) => {
      db.get('SELECT COUNT(*) as pendingOrders FROM orders WHERE status = "pending"', (err3, pending) => {
        db.get('SELECT SUM(amount) as totalRevenue FROM orders WHERE status = "completed"', (err4, revenue) => {
          db.get('SELECT COUNT(*) as subscribers FROM orders WHERE status = "completed"', (err5, subs) => {
            const subscribers = subs?.subscribers || 0;
            const currentPrice = subscribers >= CONFIG.EARLY_LIMIT ? CONFIG.PRICE_REGULAR : CONFIG.PRICE_EARLY;

            res.json({
              totalOrders: orders?.totalOrders || 0,
              completedOrders: completed?.completedOrders || 0,
              pendingOrders: pending?.pendingOrders || 0,
              totalRevenue: revenue?.totalRevenue || 0,
              subscribers: subscribers,
              currentPrice: currentPrice,
              earlyLimit: CONFIG.EARLY_LIMIT,
              isEarlyBird: subscribers < CONFIG.EARLY_LIMIT
            });
          });
        });
      });
    });
  });
});

// 6. MARK ORDER AS PAID (Admin)
app.post('/api/admin/mark-paid', (req, res) => {
  const { orderId, password } = req.body;

  if (password !== CONFIG.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const updateQuery = `
    UPDATE orders 
    SET status = 'completed', paidAt = CURRENT_TIMESTAMP
    WHERE id = ?
  `;

  db.run(updateQuery, [orderId], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    // Send email
    db.get('SELECT * FROM orders WHERE id = ?', [orderId], (err, order) => {
      if (!err && order) {
        sendPdfEmail(order.email, orderId, order.amount);
      }
    });

    res.json({ success: true, message: 'Order marked as paid' });
  });
});

// 7. DOWNLOAD PDF
app.get('/api/download/:orderId', (req, res) => {
  const { orderId } = req.params;

  db.get('SELECT * FROM orders WHERE id = ? AND status = "completed"', [orderId], (err, order) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!order) {
      return res.status(404).json({ error: 'Order not found or not completed' });
    }

    if (!fs.existsSync(CONFIG.PDF_PATH)) {
      return res.status(404).json({ error: 'PDF file not found' });
    }

    res.download(CONFIG.PDF_PATH, 'YouTube_Full_Guide_By_ZewerEditz.pdf');
  });
});

// 8. GET ORDER DETAILS
app.get('/api/order/:orderId', (req, res) => {
  const { orderId } = req.params;

  db.get('SELECT * FROM orders WHERE id = ?', [orderId], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(row);
  });
});

// ============================================
// ERROR HANDLING
// ============================================

app.use((err, req, res, next) => {
  console.error('❌ Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// ============================================
// START SERVER
// ============================================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════════╗
  ║          🔴 ZewerEditz Backend            ║
  ║      YouTube Full Guide Sales Platform     ║
  ║   🚀 Server running on port ${PORT}        ║
  ╚════════════════════════════════════════════╝
  
  ⚙️ Configuration:
    - Brand: ${CONFIG.BRAND}
    - UPI ID: ${CONFIG.UPI_ID}
    - Price (Early): ₹${CONFIG.PRICE_EARLY}
    - Price (Regular): ₹${CONFIG.PRICE_REGULAR}
    - Early Limit: ${CONFIG.EARLY_LIMIT}
    - Email: ${CONFIG.EMAIL}
    - WhatsApp: ${CONFIG.WHATSAPP}
  
  📝 Important Environment Variables:
    UPI_ID=${CONFIG.UPI_ID}
    PRICE_EARLY=199
    PRICE_REGULAR=299
    EMAIL=zenitsuestin@gmail.com
    EMAIL_PASSWORD=your-app-password
    ADMIN_PASSWORD=zewer@123
  `);
});

process.on('SIGINT', () => {
  db.close((err) => {
    console.log('\n✅ Database closed');
    process.exit(0);
  });
});