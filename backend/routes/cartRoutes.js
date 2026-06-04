const express = require("express");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate("items.product");

    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { productId } = req.body;

    const product = await Product.findById(productId);

if (!product) {
  return res.status(404).json({
    message: "Product not found"
  });
}

if (product.stock <= 0) {
  return res.status(400).json({
    message: "Product out of stock"
  });
}

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    const item = cart.items.find(i => i.product.toString() === productId);

    if (item) {
      if (item.quantity >= product.stock) {
        return res.status(400).json({ message: `Only ${product.stock} items available in stock` });
      }

      item.quantity += 1;
    } else {
      if (product.stock < 1) {
        return res.status(400).json({ message: "Product out of stock" });
      }

      cart.items.push({
        product: productId,
        quantity: 1
      });
    }

    await cart.save();

    cart = await Cart.findOne({ user: req.user.id }).populate("items.product");

    res.json({
      message: "Product added to cart",
      cart
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.put("/update", authMiddleware, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (quantity > product.stock) {
      return res.status(400).json({ message: `Only ${product.stock} items available in stock` });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(i => i.product.toString() === productId);

    if (!item) {
      return res.status(404).json({ message: "Product not found in cart" });
    }

    item.quantity = quantity;

    await cart.save();

    cart = await Cart.findOne({ user: req.user.id }).populate("items.product");

    res.json({
      message: "Cart updated",
      cart
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.delete("/remove/:productId", authMiddleware, async (req, res) => {
  try {
    const productId = req.params.productId;

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(i => i.product.toString() !== productId);

    await cart.save();

    cart = await Cart.findOne({ user: req.user.id }).populate("items.product");

    res.json({
      message: "Product removed from cart",
      cart
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;