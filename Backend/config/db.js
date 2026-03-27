const mongoose = require("mongoose");
const logger = require("./logger");
const dns = require("dns");

// Set public DNS if local DNS fails to resolve SRV records
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  try {
    logger.info("Attempting to connect to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    logger.info("✅ MongoDB connected");
  } catch (err) {
    logger.error("❌ MongoDB connection error", {
      error: err.message,
      stack: err.stack,
    });
    process.exit(1);
  }
};

module.exports = connectDB;
