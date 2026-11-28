import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { dashboardStats } from "./dashboard.controller.js";

const router = Router();
router.use(authenticate);
router.get("/stats", dashboardStats);
export default router;
