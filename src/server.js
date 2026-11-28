
import dns from "node:dns";

// Configure DNS before loading application/database modules
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

const { default: app } = await import("./app.js");
const { env } = await import("./config/env.js");
const { connectDatabase } = await import("./config/database.js");

let server;

async function startServer() {
  try {
    console.log("Connecting to MongoDB...");

    await connectDatabase();

    console.log("MongoDB connected successfully");

    server = app.listen(env.PORT, () => {
      console.log(`Mini CRM API running at http://localhost:${env.PORT}`);
      console.log(`Environment: ${env.NODE_ENV}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down...`);

  if (server) {
    server.close(async () => {
      try {
        const mongoose = await import("mongoose");
        await mongoose.default.connection.close();
        console.log("MongoDB connection closed");
      } catch (error) {
        console.error("Shutdown error:", error);
      }

      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();
