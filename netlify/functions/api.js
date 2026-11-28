import serverless from "serverless-http";
import app from "../../src/app.js";
import { connectDatabase } from "../../src/config/database.js";

const expressHandler = serverless(app);

export const handler = async (event, context) => {
  try {
    await connectDatabase();
    return await expressHandler(event, context);
  } catch (error) {
    console.error("MongoDB connection error:", error);

    return {
      statusCode: 503,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        success: false,
        message: "Database connection unavailable",
      }),
    };
  }
};