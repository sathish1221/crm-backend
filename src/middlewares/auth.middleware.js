import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../modules/users/user.model.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const authenticate = asyncHandler(async (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization?.startsWith("Bearer ")) {
    throw new AppError("Authentication required", 401);
  }

  const token = authorization.slice(7);
  const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);

  const user = await User.findById(payload.sub).select("_id name email role isActive");
  if (!user || !user.isActive) {
    throw new AppError("User account is unavailable", 401);
  }

  req.user = user;
  next();
});

export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new AppError("You do not have permission to perform this action", 403));
    }
    next();
  };
}
