const express = require("express");
const connectDB = require("./config/db");
const swaggerUi = require("swagger-ui-express");
const swaggerDocs = require("./docs/swagger");
const { requestLogger } = require("./middleware/requestLogger");
const { errorLogger } = require("./middleware/errorLogger");

const app = express();
app.use(express.json());

// ✅ Logger middleware – minden route előtt
app.use(requestLogger);

// Connect to MongoDB
connectDB();

// Routes
app.use("/users", require("./routes/userRoutes"));
app.use("/products", require("./routes/productRoutes"));

// Swagger docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Health check route
app.get("/", (req, res) => res.send("API is working!"));

// ✅ Error logger middleware – minden route után
app.use(errorLogger);

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));
