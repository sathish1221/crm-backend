import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../users/user.model.js";
import { env } from "../../config/env.js";
import { AppError } from "../../utils/AppError.js";

export async function login({ email, password }) {
  const user = await User.findOne({ email: email.toLowerCase(), isActive: true }).select("+passwordHash");
  const passwordMatches = user ? await bcrypt.compare(password, user.passwordHash) : false;

  // Same response for unknown email and incorrect password.
  if (!user || !passwordMatches) throw new AppError("Invalid email or password", 401);

  const accessToken = jwt.sign(
    { role: user.role },
    env.JWT_ACCESS_SECRET,
    { subject: user.id, expiresIn: env.JWT_ACCESS_EXPIRES_IN }
  );

  return {
    accessToken,
    tokenType: "Bearer",
    expiresIn: env.JWT_ACCESS_EXPIRES_IN,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  };
}
