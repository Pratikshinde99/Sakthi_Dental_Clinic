// Admin Backend Server - Port 4000
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from admin frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve assets folder from root
app.use('/assets', express.static(path.join(__dirname, '../../assets')));

// Database connection with better settings
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 30000,
            socketTimeoutMS: 45000,
            family: 4
        });
        console.log('✅ MongoDB Connected (Admin Server)');
        console.log('📊 Database: sakthi_dental_clinic');
    } catch (err) {
        console.error('❌ MongoDB Connection Error:', err.message);
        console.log('🔄 Retrying in 5 seconds...');
        setTimeout(connectDB, 5000);
    }
};

connectDB();

// Routes
app.use('/api/admin', require('./routes/admin'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/settings', require('./routes/settings'));

// Default route - redirect to login
app.get('/', (req, res) => {
    res.redirect('/login.html');
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ success: true, message: 'Admin server is running', server: 'admin' });
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log('🦷 Sakthi Dental Clinic - Admin Server');
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📁 Serving frontend from: ${path.join(__dirname, '../frontend')}`);
});
