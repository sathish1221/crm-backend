import { ZodError } from "zod";
import { AppError } from "../utils/AppError.js";
import { env } from "../config/env.js";

export function notFoundHandler(req, res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

export function errorHandler(error, req, res, next) {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal server error";
  let details = error.details;

  if (error instanceof ZodError) {
    statusCode = 400;
    message = "Validation failed";
    details = error.issues.map(({ path, message: issueMessage }) => ({
      field: path.join("."),
      message: issueMessage
    }));
  } else if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID";
  } else if (error.code === 11000) {
    statusCode = 409;
    message = "A record with this value already exists";
    details = error.keyValue;
  } else if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Invalid or expired access token";
  }

  if (env.NODE_ENV !== "production" && statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(details ? { details } : {}),
    ...(env.NODE_ENV !== "production" && statusCode >= 500 ? { stack: error.stack } : {})
  });
}
