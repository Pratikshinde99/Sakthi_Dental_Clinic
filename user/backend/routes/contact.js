const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// @route   POST /api/contact
// @desc    Submit contact form (SAVES TO MONGODB)
// @access  Public
router.post('/', async (req, res) => {
    try {
        console.log('\n========================================');
        console.log('📧 NEW CONTACT MESSAGE');
        console.log('========================================');
        
        const { name, email, phone, message } = req.body;
        
        console.log('📥 Received data:', { name, email, phone, message: message ? 'Yes' : 'No' });

        // Validation
        if (!name || !email || !phone) {
            console.log('❌ Missing required fields');
            return res.status(400).json({
                success: false,
                message: 'Please provide name, email, and phone number'
            });
        }

        // Create contact data
        const contactData = {
            id: Date.now().toString(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            message: message ? message.trim() : '',
            status: 'new',
            createdAt: new Date(),
            updatedAt: new Date()
        };

        console.log('💾 Saving to MongoDB...');

        // Save directly to MongoDB
        const db = mongoose.connection.db;
        const result = await db.collection('contacts').insertOne(contactData);

        console.log('✅ SAVED TO MONGODB!');
        console.log('📝 ID:', contactData.id);
        console.log('👤 Name:', contactData.name);
        console.log('📧 Email:', contactData.email);
        console.log('📞 Phone:', contactData.phone);
        console.log('💬 Message:', contactData.message ? 'Yes' : 'No');
        console.log('🆔 MongoDB _id:', result.insertedId);
        console.log('========================================\n');

        res.status(201).json({
            success: true,
            message: 'Thank you for contacting us! We will get back to you soon.',
            data: {
                id: contactData.id,
                _id: result.insertedId,
                name: contactData.name,
                email: contactData.email,
                phone: contactData.phone,
                message: contactData.message,
                status: contactData.status,
                createdAt: contactData.createdAt
            }
        });
    } catch (error) {
        console.log('❌ ERROR SAVING CONTACT');
        console.log('Message:', error.message);
        console.log('Stack:', error.stack);
        console.log('========================================\n');
        
        res.status(500).json({
            success: false,
            message: 'Failed to submit contact form. Please try again.',
            error: error.message
        });
    }
});

module.exports = router;
