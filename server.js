const express = require("express");
const connectDB = require("./config/db");
const swaggerUi = require("swagger-ui-express");
const swaggerDocs = require("./docs/swagger");

const app = express();
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use("/users", require("./routes/userRoutes"));
app.use("/products", require("./routes/productRoutes"));

// Swagger docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Health check route
app.get("/", (req, res) => res.send("API is working!"));

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));
