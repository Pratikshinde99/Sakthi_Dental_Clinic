const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Admin Schema
const adminSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    isActive: Boolean,
    lastLogin: Date,
    createdAt: Date
});

const Admin = mongoose.models.Admin || mongoose.model('Admin', adminSchema);

// @route   POST /api/admin/login
// @desc    Simple admin login
// @access  Public
router.post('/login', async (req, res) => {
    try {
        console.log('\n========================================');
        console.log('🔐 ADMIN LOGIN ATTEMPT');
        console.log('========================================');
        console.log('📧 Email:', req.body.email);

        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            console.log('❌ Missing credentials');
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password'
            });
        }

        // Find admin
        const admin = await Admin.findOne({ email: email.toLowerCase().trim() });

        if (!admin) {
            console.log('❌ Admin not found');
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        console.log('✅ Admin found:', admin.name);

        // Check password
        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            console.log('❌ Invalid password');
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        console.log('✅ Password verified');

        // Update last login
        admin.lastLogin = new Date();
        await admin.save();

        console.log('✅ LOGIN SUCCESSFUL');
        console.log('========================================\n');

        // Return success
        return res.json({
            success: true,
            message: 'Login successful',
            data: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {
        console.error('❌ LOGIN ERROR:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Login failed. Please try again.',
            error: error.message
        });
    }
});

// @route   GET /api/admin/dashboard
// @desc    Get dashboard stats
// @access  Public
router.get('/dashboard', async (req, res) => {
    try {
        const db = mongoose.connection.db;
        
        // Get all appointments (sorted by creation date, newest first)
        const appointments = await db.collection('appointments')
            .find()
            .sort({ createdAt: -1 })
            .toArray();
        
        // Get all contacts (sorted by creation date, newest first)
        const contacts = await db.collection('contacts')
            .find()
            .sort({ createdAt: -1 })
            .toArray();
        
        const stats = {
            totalAppointments: appointments.length,
            pendingAppointments: appointments.filter(a => a.status === 'pending').length,
            confirmedAppointments: appointments.filter(a => a.status === 'confirmed').length,
            completedAppointments: appointments.filter(a => a.status === 'completed').length,
            cancelledAppointments: appointments.filter(a => a.status === 'cancelled').length,
            totalContacts: contacts.length,
            newContacts: contacts.filter(c => c.status === 'new' || !c.status).length,
            recentAppointments: appointments.slice(0, 5),
            recentContacts: contacts.slice(0, 5)
        };

        console.log('📊 Dashboard stats:', {
            total: stats.totalAppointments,
            pending: stats.pendingAppointments,
            confirmed: stats.confirmedAppointments,
            completed: stats.completedAppointments
        });

        res.json({
            success: true,
            data: stats
        });

    } catch (error) {
        console.error('❌ Dashboard error:', error.message);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
