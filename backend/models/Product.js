const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true },
    name: { type: String, required: true },
    ref: { type: String },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    image: { type: String },
    badge: { type: String },
    desc: { type: String },
    stock: { type: Number, default: 10 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);