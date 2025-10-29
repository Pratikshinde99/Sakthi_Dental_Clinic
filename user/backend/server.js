// User Backend Server - Port 3000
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

// Serve static files from user frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve assets folder from root
app.use('/assets', express.static(path.join(__dirname, '../../assets')));

// Database connection
mongoose.set('strictQuery', false);

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('✅ MongoDB Connected (User Server)');
        console.log('📊 Database: sakthi_dental_clinic');
    })
    .catch((err) => {
        console.error('❌ MongoDB Error:', err.message);
    });

// Routes
app.use('/api/contact', require('./routes/contact'));
app.use('/api/appointments', require('./routes/appointments'));

// Default route - redirect to home
app.get('/', (req, res) => {
    res.redirect('/index.html');
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ success: true, message: 'User server is running', server: 'user' });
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

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('🦷 Sakthi Dental Clinic - User Server');
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📁 Serving frontend from: ${path.join(__dirname, '../frontend')}`);
});
