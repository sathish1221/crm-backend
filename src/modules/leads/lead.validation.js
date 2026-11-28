import { z } from "zod";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid ID");

const emailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address")
  .max(254, "Email is too long");

  const phoneSchema = z
  .string()
  .trim()
  .regex(
    /^\+?[1-9]\d{7,14}$/,
    "Please enter a valid phone number with 8-15 digits"
  );

const fields = {
  name: z.string().trim().min(2).max(100),
  eemail: emailSchema.optional(),
  phone: phoneSchema.optional(),
  status: z.enum(["new", "contacted", "qualified", "lost"]).optional(),
  assignedTo: objectId.nullable().optional(),
  company: objectId.nullable().optional(),
  notes: z.string().trim().max(2000).optional()
};

export const createLeadSchema = z.object({ body: z.object({ ...fields, name: fields.name }) });
export const updateLeadSchema = z.object({
  params: z.object({ id: objectId }),
  body: z.object(fields).partial().refine((value) => Object.keys(value).length > 0, "Provide at least one field")
});
export const leadIdSchema = z.object({ params: z.object({ id: objectId }) });
export const updateLeadStatusSchema = z.object({
  params: z.object({ id: objectId }),
  body: z.object({ status: z.enum(["new", "contacted", "qualified", "lost"]) })
});
export const leadListSchema = z.object({
  query: z.object({
    search: z.string().trim().optional(),
    status: z.enum(["new", "contacted", "qualified", "lost"]).optional(),
    company: objectId.optional(),
    assignedTo: objectId.optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
    sortBy: z.enum(["createdAt", "name", "updatedAt"]).optional(),
    order: z.enum(["asc", "desc"]).optional()
  })
});
