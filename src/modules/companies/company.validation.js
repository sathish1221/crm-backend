import { z } from "zod";

const companyFields = {
  name: z.string().trim().min(2).max(120),
  industry: z.string().trim().max(100).optional(),
  location: z.string().trim().max(150).optional(),
  website: z.string().trim().url().or(z.literal("")).optional(),
  description: z.string().trim().max(1000).optional(),
};

export const createCompanySchema = z.object({
  body: z.object(companyFields),
});

export const updateCompanySchema = z.object({
  params: z.object({ id: z.string().regex(/^[a-f\d]{24}$/i) }),
  body: z
    .object(companyFields)
    .partial()
    .refine(
      (value) => Object.keys(value).length > 0,
      "Provide at least one field",
    ),
});

export const companyIdSchema = z.object({
  params: z.object({ id: z.string().regex(/^[a-f\d]{24}$/i) }),
});

export const companyListSchema = z.object({
  query: z.object({
    search: z.string().trim().optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
  }),
});
