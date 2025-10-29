const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// @route   GET /api/settings/profile
// @desc    Get admin profile
// @access  Public
router.get('/profile', async (req, res) => {
    try {
        console.log('📋 Fetching admin profile...');
        
        const db = mongoose.connection.db;
        const admin = await db.collection('admins').findOne({ email: 'admin@clinic.com' });
        
        if (!admin) {
            return res.status(404).json({
                success: false,
                message: 'Admin not found'
            });
        }

        // Don't send password
        const { password, ...adminData } = admin;

        console.log('✅ Admin profile fetched');

        res.json({
            success: true,
            data: adminData
        });

    } catch (error) {
        console.error('❌ Error fetching profile:', error.message);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   PUT /api/settings/profile
// @desc    Update admin profile
// @access  Public
router.put('/profile', async (req, res) => {
    try {
        console.log('\n========================================');
        console.log('👤 UPDATING ADMIN PROFILE');
        console.log('========================================');
        
        const { name, email, phone, clinicName, clinicAddress } = req.body;
        
        console.log('📥 Update data:', { name, email, phone, clinicName });

        const db = mongoose.connection.db;
        
        // Update admin profile
        const updateData = {
            name,
            email,
            phone: phone || '',
            clinicName: clinicName || 'Sakthi Dental Clinic',
            clinicAddress: clinicAddress || '',
            updatedAt: new Date()
        };

        const result = await db.collection('admins').findOneAndUpdate(
            { email: 'admin@clinic.com' }, // Find by current email
            { $set: updateData },
            { returnDocument: 'after' }
        );

        if (!result || !result.value) {
            return res.status(404).json({
                success: false,
                message: 'Admin not found'
            });
        }

        console.log('✅ PROFILE UPDATED!');
        console.log('👤 Name:', result.value.name);
        console.log('📧 Email:', result.value.email);
        console.log('========================================\n');

        // Don't send password
        const { password, ...adminData } = result.value;

        res.json({
            success: true,
            message: 'Profile updated successfully',
            data: adminData
        });

    } catch (error) {
        console.log('❌ ERROR UPDATING PROFILE');
        console.log('Message:', error.message);
        console.log('========================================\n');
        
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   PUT /api/settings/password
// @desc    Change admin password
// @access  Public
router.put('/password', async (req, res) => {
    try {
        console.log('\n========================================');
        console.log('🔐 CHANGING ADMIN PASSWORD');
        console.log('========================================');
        
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Please provide both current and new password'
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'New password must be at least 6 characters'
            });
        }

        const db = mongoose.connection.db;
        const admin = await db.collection('admins').findOne({ email: 'admin@clinic.com' });

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: 'Admin not found'
            });
        }

        // Verify current password
        const isMatch = await bcrypt.compare(currentPassword, admin.password);
        
        if (!isMatch) {
            console.log('❌ Current password incorrect');
            return res.status(400).json({
                success: false,
                message: 'Current password is incorrect'
            });
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // Update password
        await db.collection('admins').updateOne(
            { email: 'admin@clinic.com' },
            { 
                $set: { 
                    password: hashedPassword,
                    updatedAt: new Date()
                } 
            }
        );

        console.log('✅ PASSWORD CHANGED SUCCESSFULLY!');
        console.log('========================================\n');

        res.json({
            success: true,
            message: 'Password changed successfully'
        });

    } catch (error) {
        console.log('❌ ERROR CHANGING PASSWORD');
        console.log('Message:', error.message);
        console.log('========================================\n');
        
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
