const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String, required: true } // e.g., Salon, Spa, Cleaning, Appliances
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
