import { z } from "zod";

export const userListSchema = z.object({
  query: z.object({
    search: z.string().trim().optional(),
    role: z.enum(["admin", "user"]).optional(),
    page: z.string().optional(),
    limit: z.string().optional()
  })
});

export const createUserSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(80),
    email: z.string().trim().email().transform((value) => value.toLowerCase()),
    password: z.string().min(10).max(72),
    role: z.enum(["admin", "user"]).default("user")
  })
});
