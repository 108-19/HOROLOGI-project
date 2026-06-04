const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

const products = [
  {
    brand: "Rolex",
    name: "Submariner Date",
    ref: "Ref. 126610LN",
    price: 14200,
    category: "Diver",
    emoji: "⌚",
    badge: "Bestseller",
    desc: "The quintessential diving watch. Water-resistant to 300m, featuring Rolex's legendary Oyster case.",
    stock: 10
  },
  {
    brand: "Patek Philippe",
    name: "Nautilus",
    ref: "Ref. 5711/1A-010",
    price: 134500,
    category: "Sport",
    emoji: "🕰️",
    badge: "Iconic",
    desc: "One of the most sought-after watches in the world with an integrated steel bracelet.",
    stock: 5
  },
  {
    brand: "Audemars Piguet",
    name: "Royal Oak",
    ref: "Ref. 15500ST",
    price: 89000,
    category: "Sport",
    emoji: "👑",
    badge: "New",
    desc: "An iconic luxury sports watch with a recognizable octagonal bezel.",
    stock: 6
  },
  {
    brand: "IWC",
    name: "Portugieser Chronograph",
    ref: "Ref. IW371601",
    price: 12800,
    category: "Dress",
    emoji: "🌐",
    badge: "",
    desc: "A classic pocket-watch aesthetic in a modern wristwatch.",
    stock: 8
  },
  {
    brand: "Omega",
    name: "Seamaster 300",
    ref: "Ref. 234.30.41.21.01.001",
    price: 7800,
    category: "Diver",
    emoji: "🌊",
    badge: "",
    desc: "A professional diving watch with elegant design and strong heritage.",
    stock: 12
  },
  {
    brand: "Jaeger-LeCoultre",
    name: "Reverso Classic",
    ref: "Ref. Q3858522",
    price: 9400,
    category: "Dress",
    emoji: "✨",
    badge: "Limited",
    desc: "An Art Deco icon with a unique reversible case.",
    stock: 7
  },
  {
    brand: "Richard Mille",
    name: "RM 011",
    ref: "Ref. RM 011-03",
    price: 210000,
    category: "Sport",
    emoji: "🔩",
    badge: "Exclusive",
    desc: "A technical tour de force inspired by racing mechanics.",
    stock: 3
  },
  {
    brand: "A. Lange & Söhne",
    name: "Lange 1",
    ref: "Ref. 191.032",
    price: 37500,
    category: "Dress",
    emoji: "⚙️",
    badge: "",
    desc: "A masterpiece of German watchmaking with an asymmetric dial.",
    stock: 4
  },
  {
    brand: "Tudor",
    name: "Black Bay 58",
    ref: "Ref. M79030N",
    price: 3750,
    category: "Diver",
    emoji: "⚓",
    badge: "Best Value",
    desc: "A compact vintage-inspired diver watch with exceptional value.",
    stock: 15
  },
  {
    brand: "Vacheron Constantin",
    name: "Overseas",
    ref: "Ref. 4500V/110A",
    price: 28400,
    category: "Sport",
    emoji: "🌍",
    badge: "",
    desc: "A refined sports watch designed for the modern traveler.",
    stock: 5
  },
  {
    brand: "Cartier",
    name: "Santos de Cartier",
    ref: "Ref. WSSA0061",
    price: 8700,
    category: "Dress",
    emoji: "💎",
    badge: "New",
    desc: "One of the world's first wristwatches with a bold square case.",
    stock: 9
  },
  {
    brand: "Breitling",
    name: "Navitimer B01",
    ref: "Ref. AB0137",
    price: 9500,
    category: "Sport",
    emoji: "✈️",
    badge: "",
    desc: "The aviator's watch with its iconic circular slide rule bezel.",
    stock: 11
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany();
    await Product.insertMany(products);

    console.log("Products seeded successfully");
    process.exit();
  } catch (error) {
    console.log("Seeding error:", error.message);
    process.exit(1);
  }
};

seedProducts();