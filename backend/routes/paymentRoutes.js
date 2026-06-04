const express = require("express");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const router = express.Router();

router.post("/create-checkout-session", async (req, res) => {
  try {
    const { cart } = req.body;

    if (!cart || cart.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: cart.map(item => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: `${item.brand} ${item.name}`,
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.qty,
      })),
      success_url: `${req.body.frontendOrigin}/index.html?payment=success`,
      cancel_url: `${req.body.frontendOrigin}/index.html?payment=cancel`,
    });

    res.json({ url: session.url });

  } catch (error) {
    res.status(500).json({
      message: "Payment error",
      error: error.message
    });
  }
});

module.exports = router;