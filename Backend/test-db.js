const mongoose = require('mongoose');
const uri = "mongodb+srv://EXTRA:EXTRA@cluster0.b36xunv.mongodb.net/myDB";

async function run() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(uri);
    console.log("Connected successfully!");
    await mongoose.connection.close();
  } catch (err) {
    console.error("Connection failed:", err);
  } finally {
    process.exit();
  }
}

run();
