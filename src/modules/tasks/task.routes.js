import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import * as controller from "./task.controller.js";
import {
  createTaskSchema,
  updateTaskSchema,
  updateTaskStatusSchema,
  taskIdSchema,
  taskListSchema,
} from "./task.validation.js";

const router = Router();
router.use(authenticate);
router.get("/", validate(taskListSchema), controller.listTasks);
router.post(
  "/",
  authorize("admin"),
  validate(createTaskSchema),
  controller.createTask,
);
router.patch(
  "/:id/status",
  validate(updateTaskStatusSchema),
  controller.updateTaskStatus,
);
router.patch(
  "/:id",
  authorize("admin"),
  validate(updateTaskSchema),
  controller.updateTask,
);
export default router;
