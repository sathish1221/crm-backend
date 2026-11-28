import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { loginSchema } from "./auth.validation.js";
import { loginController, meController } from "./auth.controller.js";

const router = Router();
router.post("/login", validate(loginSchema), loginController);
router.get("/me", authenticate, meController);
export default router;
