import bcrypt from "bcryptjs";
import { User } from "./user.model.js";
import { AppError } from "../../utils/AppError.js";
import { env } from "../../config/env.js";
import { getPagination, paginationMeta } from "../../utils/pagination.js";

export async function createUser(payload) {
  const existing = await User.exists({ email: payload.email.toLowerCase() });
  if (existing)
    throw new AppError("An account with this email already exists", 409);

  const passwordHash = await bcrypt.hash(
    payload.password,
    env.BCRYPT_SALT_ROUNDS,
  );
  const user = await User.create({
    name: payload.name,
    email: payload.email,
    passwordHash,
    role: payload.role,
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
  };
}

export async function listUsers(query) {
  const { page, limit, skip } = getPagination(query);
  const filter = { isActive: true };
  if (query.role) filter.role = query.role;
  if (query.search) {
    const regex = new RegExp(escapeRegex(query.search), "i");
    filter.$or = [{ name: regex }, { email: regex }];
  }
  const [items, total] = await Promise.all([
    User.find(filter)
      .select("name email role isActive")
      .sort({ name: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    User.countDocuments(filter),
  ]);
  return { items, meta: paginationMeta({ page, limit, total }) };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function getActiveUserOrThrow(id) {
  const user = await User.findOne({ _id: id, isActive: true }).select(
    "_id name email role",
  );
  if (!user) throw new AppError("Assigned user not found", 404);
  return user;
}
