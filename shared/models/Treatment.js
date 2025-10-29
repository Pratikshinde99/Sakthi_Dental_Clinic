const mongoose = require('mongoose');

const treatmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Treatment name is required'],
        trim: true,
        unique: true
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true
    },
    imageUrl: {
        type: String,
        trim: true,
        default: '../assets/images/Treatments/default.png'
    },
    category: {
        type: String,
        enum: ['general', 'cosmetic', 'surgical', 'pediatric', 'orthodontic'],
        default: 'general'
    },
    duration: {
        type: String,
        trim: true
    },
    price: {
        type: String,
        trim: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    order: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update timestamp on save
treatmentSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Index for faster queries
treatmentSchema.index({ isActive: 1, order: 1 });

module.exports = mongoose.model('Treatment', treatmentSchema);
