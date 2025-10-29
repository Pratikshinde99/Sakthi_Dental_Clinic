const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// @route   GET /api/contacts
// @desc    Get all contacts with filtering and search
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { status, search, page = 1, limit = 20 } = req.query;
        
        console.log('📧 Admin fetching contacts with filters:', { status, search, page, limit });
        
        const db = mongoose.connection.db;
        
        // Build query
        const query = {};
        
        // Filter by status
        if (status && status !== '' && status !== 'All Status') {
            query.status = status;
        }
        
        // Search by name or email
        if (search && search.trim() !== '') {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }
        
        console.log('🔍 Query:', JSON.stringify(query));
        
        // Get total count for pagination
        const total = await db.collection('contacts').countDocuments(query);
        
        // Get contacts with pagination
        const contacts = await db.collection('contacts')
            .find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit))
            .toArray();
        
        console.log(`✅ Found ${contacts.length} contacts (total: ${total})`);

        res.json({
            success: true,
            count: contacts.length,
            total: total,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            data: contacts
        });

    } catch (error) {
        console.error('❌ Error fetching contacts:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch contacts',
            error: error.message
        });
    }
});

// @route   GET /api/contacts/:id
// @desc    Get single contact
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const db = mongoose.connection.db;
        const { ObjectId } = require('mongodb');
        
        let contact;
        
        if (ObjectId.isValid(req.params.id)) {
            contact = await db.collection('contacts').findOne({ 
                _id: new ObjectId(req.params.id) 
            });
        }

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        res.json({
            success: true,
            data: contact
        });
    } catch (error) {
        console.error('❌ Error fetching contact:', error.message);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   PATCH /api/contacts/:id/status
// @desc    Update contact status
// @access  Public
router.patch('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;

        if (!['new', 'read', 'archived'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status value'
            });
        }

        const db = mongoose.connection.db;
        const { ObjectId } = require('mongodb');
        
        const result = await db.collection('contacts').findOneAndUpdate(
            { _id: new ObjectId(req.params.id) },
            { $set: { status } },
            { returnDocument: 'after' }
        );

        if (!result || !result.value) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        console.log(`✅ Updated contact ${req.params.id} status to: ${status}`);

        res.json({
            success: true,
            message: 'Contact status updated successfully',
            data: result.value
        });
    } catch (error) {
        console.error('❌ Error updating contact:', error.message);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   DELETE /api/contacts/:id
// @desc    Delete contact
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const db = mongoose.connection.db;
        const { ObjectId } = require('mongodb');
        
        const result = await db.collection('contacts').deleteOne({ 
            _id: new ObjectId(req.params.id) 
        });

        if (!result || result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        console.log(`✅ Deleted contact ${req.params.id}`);

        res.json({
            success: true,
            message: 'Contact deleted successfully'
        });
    } catch (error) {
        console.error('❌ Error deleting contact:', error.message);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
