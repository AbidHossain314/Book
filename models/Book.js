const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String },
    price: { type: Number, required: true },
    condition: { type: String, required: true, enum: ['New', 'Like New', 'Good', 'Fair', 'Poor'] },
    description: { type: String },
    imageUrl: { type: String, required: true },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Book', bookSchema);
