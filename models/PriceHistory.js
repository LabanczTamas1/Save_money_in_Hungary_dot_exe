const mongoose = require("mongoose");

/**
 * @swagger
 * components:
 *   schemas:
 *     PriceHistory:
 *       type: object
 *       required:
 *         - product
 *         - date
 *         - price
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated ID
 *         product:
 *           type: string
 *           description: Product ID
 *         date:
 *           type: string
 *           format: date-time
 *         price:
 *           type: number
 *         best_price_last_month:
 *           type: number
 *       example:
 *         product: "6565f8e2c8e4f8a1b2c3d4e5"
 *         date: "2025-11-28T12:00:00Z"
 *         price: 899.99
 */
const priceHistorySchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  date: { type: Date, default: Date.now },
  price: { type: Number, required: true },
});

// Add best_price_last_month field
priceHistorySchema.add({
  best_price_last_month: { type: Number }
});

module.exports = mongoose.model("PriceHistory", priceHistorySchema);
