import { z } from "zod";

const objectId = z.string().regex(/^[a-f\d]{24}$/i);
export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().trim().min(2).max(160),
    description: z.string().trim().max(2000).optional(),
    lead: objectId,
    assignedTo: objectId,
    dueDate: z.coerce.date(),
  }),
});
export const updateTaskSchema = z.object({
  params: z.object({ id: objectId }),
  body: z
    .object({
      title: z.string().trim().min(2).max(160).optional(),
      description: z.string().trim().max(2000).optional(),
      lead: objectId.optional(),
      assignedTo: objectId.optional(),
      dueDate: z.coerce.date().optional(),
    })
    .refine(
      (value) => Object.keys(value).length > 0,
      "Provide at least one field",
    ),
});
export const updateTaskStatusSchema = z.object({
  params: z.object({ id: objectId }),
  body: z.object({ status: z.enum(["pending", "in_progress", "completed"]) }),
});
export const taskIdSchema = z.object({ params: z.object({ id: objectId }) });
export const taskListSchema = z.object({
  query: z.object({
    status: z.enum(["pending", "in_progress", "completed"]).optional(),
    assignedTo: objectId.optional(),
    lead: objectId.optional(),
    due: z.enum(["today", "overdue"]).optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
  }),
});
