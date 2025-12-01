const logger = require("../loggers/logger.js");

function errorLogger(err, req, res, next) {
  logger.error({
    type: "error",
    message: err.message,
    stack: err.stack,
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
  });

  res.status(err.status || 500).json({
    message: "Internal server error",
  });
}

module.exports = { errorLogger };
