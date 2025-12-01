const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

/**
 * @swagger
 * /products/search:
 *   get:
 *     summary: Search products by name
 *     parameters:
 *       - in: query
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of matching products
 */
router.get("/search", productController.searchProductsByName);

/**
 * @swagger
 * /products/best-price:
 *   get:
 *     summary: Get product with best (lowest) price
 *     responses:
 *       200:
 *         description: Product with best price
 */
router.get("/best-price", productController.getBestPriceProduct);

/**
 * @swagger
 * /products/best-price-last-month:
 *   get:
 *     summary: Get product with best price in the last month
 *     responses:
 *       200:
 *         description: Product with best price in last month
 */
router.get("/best-price-last-month", productController.getBestPriceLastMonth);

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create a new product
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       200:
 *         description: Product created successfully
 */
router.post("/", productController.createProduct);

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     responses:
 *       200:
 *         description: List of products
 */
router.get("/", productController.getProducts);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get product by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product details
 */
router.get("/:id", productController.getProductById);

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update product by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       200:
 *         description: Product updated
 */
router.put("/:id", productController.updateProduct);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Delete product by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product deleted
 */
router.delete("/:id", productController.deleteProduct);

/**
 * @swagger
 * /products/{id}/price-history:
 *   get:
 *     summary: Get price history for a product
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Price history
 */
router.get("/:id/price-history", productController.getPriceHistory);

/**
 * @swagger
 * /products/{id}/price-history:
 *   post:
 *     summary: Add a price history entry for a product
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PriceHistory'
 *     responses:
 *       200:
 *         description: Price history entry added
 */
router.post("/:id/price-history", productController.addPriceHistory);

module.exports = router;
