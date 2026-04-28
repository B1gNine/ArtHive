const mongoose = require('mongoose');

const ArtworkSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    currency: { type: String, default: "$" },
    price: { type: Number, required: true },
    image: { type: String, required: true }, 
    sellerId: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  });

module.exports = mongoose.model('Artwork', ArtworkSchema);
