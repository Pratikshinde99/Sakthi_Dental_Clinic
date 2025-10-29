const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// @route   GET /api/appointments
// @desc    Get all appointments for admin with filtering and search
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { status, search, page = 1, limit = 20 } = req.query;
        
        console.log('📋 Admin fetching appointments with filters:', { status, search, page, limit });
        
        const db = mongoose.connection.db;
        
        // Build query
        const query = {};
        
        // Filter by status
        if (status && status !== '' && status !== 'All Status') {
            query.status = status;
        }
        
        // Search by name, email, or phone
        if (search && search.trim() !== '') {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { phone: { $regex: search, $options: 'i' } }
            ];
        }
        
        console.log('🔍 Query:', JSON.stringify(query));
        
        // Get total count for pagination
        const total = await db.collection('appointments').countDocuments(query);
        
        // Get appointments with pagination
        const appointments = await db.collection('appointments')
            .find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit))
            .toArray();
        
        console.log(`✅ Found ${appointments.length} appointments (total: ${total})`);

        return res.json({
            success: true,
            count: appointments.length,
            total: total,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            data: appointments
        });

    } catch (error) {
        console.error('❌ Error fetching appointments:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch appointments',
            error: error.message
        });
    }
});

// @route   GET /api/appointments/stats
// @desc    Get appointment statistics
// @access  Public
router.get('/stats', async (req, res) => {
    try {
        const db = mongoose.connection.db;
        const appointments = await db.collection('appointments').find().toArray();
        
        const stats = {
            total: appointments.length,
            pending: appointments.filter(a => a.status === 'pending').length,
            confirmed: appointments.filter(a => a.status === 'confirmed').length,
            completed: appointments.filter(a => a.status === 'completed').length,
            cancelled: appointments.filter(a => a.status === 'cancelled').length
        };

        console.log('📊 Appointment stats:', stats);

        res.json({
            success: true,
            data: stats
        });

    } catch (error) {
        console.error('❌ Error fetching stats:', error.message);
        res.status(500).json({
            success: false,
            message: error.message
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
            message: error.message
        });
    }
});

// @route   PUT /api/appointments/:id/status
// @desc    Update appointment status
// @access  Public
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;

        if (!['pending', 'confirmed', 'completed', 'cancelled'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status value'
            });
        }

        const db = mongoose.connection.db;
        const { ObjectId } = require('mongodb');
        
        let result;
        
        // Try to update by ObjectId first
        if (ObjectId.isValid(req.params.id)) {
            result = await db.collection('appointments').findOneAndUpdate(
                { _id: new ObjectId(req.params.id) },
                { $set: { status, updatedAt: new Date() } },
                { returnDocument: 'after' }
            );
        }
        
        // If not found, try by custom id field
        if (!result || !result.value) {
            result = await db.collection('appointments').findOneAndUpdate(
                { id: req.params.id },
                { $set: { status, updatedAt: new Date() } },
                { returnDocument: 'after' }
            );
        }

        if (!result || !result.value) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        console.log(`✅ Updated appointment ${req.params.id} status to: ${status}`);

        res.json({
            success: true,
            message: 'Appointment status updated successfully',
            data: result.value
        });
    } catch (error) {
        console.error('❌ Error updating status:', error.message);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   DELETE /api/appointments/:id
// @desc    Delete appointment
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const db = mongoose.connection.db;
        const { ObjectId } = require('mongodb');
        
        let result;
        
        // Try to delete by ObjectId first
        if (ObjectId.isValid(req.params.id)) {
            result = await db.collection('appointments').deleteOne({ 
                _id: new ObjectId(req.params.id) 
            });
        }
        
        // If not found, try by custom id field
        if (!result || result.deletedCount === 0) {
            result = await db.collection('appointments').deleteOne({ 
                id: req.params.id 
            });
        }

        if (!result || result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        console.log(`✅ Deleted appointment ${req.params.id}`);

        res.json({
            success: true,
            message: 'Appointment deleted successfully'
        });
    } catch (error) {
        console.error('❌ Error deleting appointment:', error.message);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
