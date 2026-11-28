import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import * as controller from "./company.controller.js";
import {
  createCompanySchema,
  updateCompanySchema,
  companyIdSchema,
  companyListSchema,
} from "./company.validation.js";

const router = Router();
router.use(authenticate);
router.get("/", validate(companyListSchema), controller.listCompanies);
router.post(
  "/",
  authorize("admin"),
  validate(createCompanySchema),
  controller.createCompany,
);
router.get("/:id/leads", validate(companyIdSchema), controller.getCompanyLeads);
router.get("/:id", validate(companyIdSchema), controller.getCompany);
router.patch(
  "/:id",
  authorize("admin"),
  validate(updateCompanySchema),
  controller.updateCompany,
);
export default router;
