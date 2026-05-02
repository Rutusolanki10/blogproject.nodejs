const mongoose = require('mongoose');

const shoeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    brand: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    category: {
      type: String,
      required: true,
      enum: ['Running', 'Sneakers', 'Formal', 'Sports', 'Casual', 'Boots'],
    },
    audience: {
      type: String,
      required: true,
      enum: ['Men', 'Women', 'Kids'],
      default: 'Men',
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    color: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    sizeRange: {
      type: String,
      required: true,
      trim: true,
      maxlength: 40,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Shoe', shoeSchema);
