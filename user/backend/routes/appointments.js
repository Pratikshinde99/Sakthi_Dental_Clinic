const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// @route   POST /api/appointments
// @desc    Create new appointment (SAVES TO MONGODB)
// @access  Public
router.post('/', async (req, res) => {
    try {
        console.log('\n========================================');
        console.log('📋 NEW APPOINTMENT REQUEST');
        console.log('========================================');
        
        const { name, email, phone, date, time, treatment, message } = req.body;
        
        console.log('📥 Received data:', { name, email, phone, date, time, treatment });
        
        // Validate required fields
        if (!name || !email || !phone || !date || !time || !treatment) {
            console.log('❌ Missing required fields');
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields'
            });
        }
        
        // Create appointment data
        const appointmentData = {
            id: Date.now().toString(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            date: new Date(date),
            time: time,
            treatment: treatment,
            message: message || '',
            status: 'pending',
            createdAt: new Date(),
            updatedAt: new Date()
        };
        
        console.log('💾 Saving to MongoDB...');
        
        // Save directly to MongoDB
        const db = mongoose.connection.db;
        const result = await db.collection('appointments').insertOne(appointmentData);
        
        console.log('✅ SAVED TO MONGODB!');
        console.log('📝 ID:', appointmentData.id);
        console.log('👤 Name:', appointmentData.name);
        console.log('📧 Email:', appointmentData.email);
        console.log('📞 Phone:', appointmentData.phone);
        console.log('📅 Date:', appointmentData.date);
        console.log('⏰ Time:', appointmentData.time);
        console.log('🏥 Treatment:', appointmentData.treatment);
        console.log('📊 Status:', appointmentData.status);
        console.log('🆔 MongoDB _id:', result.insertedId);
        console.log('========================================\n');

        // Return success
        return res.status(201).json({
            success: true,
            message: 'Appointment booked successfully! We will contact you soon.',
            data: {
                id: appointmentData.id,
                _id: result.insertedId,
                name: appointmentData.name,
                email: appointmentData.email,
                phone: appointmentData.phone,
                date: appointmentData.date,
                time: appointmentData.time,
                treatment: appointmentData.treatment,
                message: appointmentData.message,
                status: appointmentData.status,
                createdAt: appointmentData.createdAt,
                updatedAt: appointmentData.updatedAt
            }
        });
    } catch (error) {
        console.log('❌ ERROR SAVING TO MONGODB');
        console.log('Message:', error.message);
        console.log('Stack:', error.stack);
        console.log('========================================\n');
        
        return res.status(500).json({
            success: false,
            message: 'Failed to book appointment. Please try again.',
            error: error.message
        });
    }
});

// @route   GET /api/appointments
// @desc    Get all appointments
// @access  Public
router.get('/', async (req, res) => {
    try {
        console.log('📋 Fetching all appointments from MongoDB...');
        
        const db = mongoose.connection.db;
        const appointments = await db.collection('appointments')
            .find()
            .sort({ createdAt: -1 })
            .toArray();
        
        console.log(`✅ Found ${appointments.length} appointments`);
        
        res.json({ 
            success: true, 
            count: appointments.length,
            data: appointments
        });
    } catch (error) {
        console.error('❌ Error fetching appointments:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch appointments',
            error: error.message
        });
    }
});

// @route   GET /api/appointments/:id
// @desc    Get single appointment
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const db = mongoose.connection.db;
        const { ObjectId } = require('mongodb');
        
        let appointment;
        
        // Try to find by ObjectId first
        if (ObjectId.isValid(req.params.id)) {
            appointment = await db.collection('appointments').findOne({ 
                _id: new ObjectId(req.params.id) 
            });
        }
        
        // If not found, try by custom id field
        if (!appointment) {
            appointment = await db.collection('appointments').findOne({ 
                id: req.params.id 
            });
        }
        
        if (!appointment) {
            return res.status(404).json({ 
                success: false, 
                message: 'Appointment not found' 
            });
        }
        
        res.json({ 
            success: true, 
            data: appointment 
        });
    } catch (error) {
        console.error('❌ Error fetching appointment:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch appointment',
            error: error.message
        });
    }
});

module.exports = router;
