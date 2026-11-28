import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import * as controller from "./lead.controller.js";
import {
  createLeadSchema,
  updateLeadSchema,
  leadIdSchema,
  updateLeadStatusSchema,
  leadListSchema,
} from "./lead.validation.js";

const router = Router();
router.use(authenticate);
router.get("/", validate(leadListSchema), controller.listLeads);
router.post(
  "/",
  authorize("admin"),
  validate(createLeadSchema),
  controller.createLead,
);
router.get("/:id", validate(leadIdSchema), controller.getLead);
router.patch(
  "/:id/status",
  authorize("admin"),
  validate(updateLeadStatusSchema),
  controller.updateLeadStatus,
);
router.patch(
  "/:id",
  authorize("admin"),
  validate(updateLeadSchema),
  controller.updateLead,
);
router.delete(
  "/:id",
  authorize("admin"),
  validate(leadIdSchema),
  controller.deleteLead,
);
export default router;
