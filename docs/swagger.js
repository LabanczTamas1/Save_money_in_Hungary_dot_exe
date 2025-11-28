const swaggerJsDoc = require("swagger-jsdoc");

const options = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "MyApp API",
      version: "1.0.0",
      description: "API documentation for MyApp",
    },
    servers: [{ url: "http://localhost:3000" }],
  },
  apis: ["./models/*.js", "./routes/*.js"],
};

module.exports = swaggerJsDoc(options);
