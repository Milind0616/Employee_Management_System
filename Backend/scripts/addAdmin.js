/**
 * Script to add a new admin user to the database
 */

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");

dotenv.config();

async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ MongoDB connected");
}

const adminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, default: "Administrator" },
    accountRole: { type: String, default: "admin" },
    isFirstLogin: { type: Boolean, default: false },
    lastLogin: { type: Date },
    passwordChangedAt: { type: Date },
  },
  { timestamps: true }
);

const Admin = mongoose.model("Admin", adminSchema);

async function addAdmin() {
  const email = "eshaanpal08@gmail.com";
  const password = "admin123";
  const name = "Eshaan Pal";

  // Check if already exists
  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`⚠️  Admin with email ${email} already exists.`);
    return;
  }

  const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  const admin = new Admin({
    email,
    password: hashedPassword,
    name,
    accountRole: "admin",
    isFirstLogin: false,
  });

  await admin.save();
  console.log(`✅ Admin created successfully!`);
  console.log(`   Email: ${email}`);
  console.log(`   Name:  ${name}`);
  console.log(`   Role:  admin`);
}

async function main() {
  try {
    await connectDB();
    await addAdmin();
  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Database connection closed");
    process.exit(0);
  }
}

main();
