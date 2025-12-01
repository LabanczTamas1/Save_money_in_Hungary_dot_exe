const mongoose = require("mongoose");

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - store_name
 *         - link_to_store
 *         - price
 *         - product_category
 *         - date_added
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated ID
 *         name:
 *           type: string
 *         store_name:
 *           type: string
 *         link_to_store:
 *           type: string
 *         price:
 *           type: number
 *         product_category:
 *           type: string
 *         date_added:
 *           type: string
 *           format: date-time
 *         added_by:
 *           type: string
 *           description: "User ID or 'automatic'"
 *       example:
 *         name: "Laptop"
 *         store_name: "Amazon"
 *         link_to_store: "https://amazon.com/laptop"
 *         price: 999.99
 *         product_category: "Electronics"
 *         date_added: "2025-11-28T12:00:00Z"
 *         added_by: "automatic"
 */
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  store_name: { type: String, required: true },
  link_to_store: { type: String, required: true },
  price: { type: Number, required: true },
  product_category: { type: String, required: true },
  date_added: { type: Date, default: Date.now },
  added_by: { type: String, required: true }, // user id or 'automatic'
});

module.exports = mongoose.model("Product", productSchema);
