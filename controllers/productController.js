const mongoose = require("mongoose");
const Product = require("../models/Product");
const PriceHistory = require("../models/PriceHistory");

exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    // Add initial price to price history
    await PriceHistory.create({ product: product._id, price: product.price });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    // Add new price to price history if price changed
    if (req.body.price && req.body.price !== product.price) {
      await PriceHistory.create({ product: product._id, price: req.body.price });
    }
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    await PriceHistory.deleteMany({ product: req.params.id });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getPriceHistory = async (req, res) => {
  try {
    const history = await PriceHistory.find({ product: req.params.id }).sort({ date: 1 });
    res.json(history);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.addPriceHistory = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    const now = req.body.date ? new Date(req.body.date) : new Date();
    const oneMonthAgo = new Date(now);
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    const lastMonthHistories = await PriceHistory.find({ product: req.params.id, date: { $gte: oneMonthAgo, $lte: now } });
    let bestPrice = req.body.price;
    if (lastMonthHistories.length) {
      bestPrice = Math.min(...lastMonthHistories.map(h => h.price), req.body.price);
    }
    const entry = await PriceHistory.create({ product: req.params.id, price: req.body.price, date: req.body.date, best_price_last_month: bestPrice });
    res.json(entry);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.searchProductsByName = async (req, res) => {
  const { name } = req.query;
  const products = await Product.find({ name: { $regex: name, $options: "i" } });
  res.json(products);
};

exports.getBestPriceProduct = async (req, res) => {
  // Find product with lowest price
  const product = await Product.findOne().sort({ price: 1 });
  if (!product) return res.status(404).json({ message: "No products found" });
  res.json(product);
};

exports.getBestPriceLastMonth = async (req, res) => {
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
  // Find all price history entries in last month
  const histories = await PriceHistory.find({ date: { $gte: oneMonthAgo } }).sort({ price: 1 });
  if (!histories.length) return res.status(404).json({ message: "No price history found in last month" });
  // Get product with lowest price in last month
  const bestHistory = histories[0];
  const product = await Product.findById(bestHistory.product);
  res.json({ product, best_price: bestHistory.price });
};
