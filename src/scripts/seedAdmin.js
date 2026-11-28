import dns from "node:dns";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

// Configure DNS before connecting to MongoDB
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// Load application modules after DNS configuration
const { env } = await import("../config/env.js");
const { connectDatabase } = await import("../config/database.js");
const { User } = await import("../modules/users/user.model.js");

async function seedAdmin() {
  try {
    console.log("Connecting to MongoDB...");

    await connectDatabase();

    console.log("MongoDB connected successfully");

    const email = process.env.ADMIN_EMAIL?.toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME || "CRM Administrator";

    if (!email || !password || password.length < 10) {
      throw new Error(
        "Set ADMIN_EMAIL and ADMIN_PASSWORD (minimum 10 characters) in .env",
      );
    }

    const existing = await User.findOne({ email });

    if (existing) {
      console.log(`Admin already exists: ${email}`);
      return;
    }

    const passwordHash = await bcrypt.hash(password, env.BCRYPT_SALT_ROUNDS);

    await User.create({
      name,
      email,
      passwordHash,
      role: "admin",
    });

    console.log(`Admin user created successfully: ${email}`);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
      console.log("MongoDB connection closed");
    }
  }
}

seedAdmin().catch((error) => {
  console.error("Admin seeding failed:", error);
  process.exitCode = 1;
});
