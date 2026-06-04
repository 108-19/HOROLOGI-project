const express = require("express");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const authMiddleware = require("../middleware/authMiddleware");
const Product = require("../models/Product");

const router = express.Router();

// Create order
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { items, total } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Order items are required" });
    }

    const orderItems = [];

    for (const item of items) {
      const productId = item.product || item.id || item._id;

      const product = await Product.findById(productId);

      if (!product) {
        return res.status(404).json({ message: `${item.name} not found` });
      }

      const quantity = item.qty || item.quantity || 1;

      if (product.stock < quantity) {
        return res.status(400).json({
          message: `Only ${product.stock} items available for ${product.name}`
        });
      }

      product.stock -= quantity;
      await product.save();

      orderItems.push({
        product: product._id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        quantity
      });
    }

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      total
    });

    await Cart.findOneAndUpdate(
      { user: req.user.id },
      { items: [] }
    );

    res.status(201).json({
      message: "Order created successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get my orders
router.get("/my-orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;