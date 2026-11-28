import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { createUserSchema, userListSchema } from "./user.validation.js";
import { createUser, getUsers } from "./user.controller.js";

const router = Router();
router.use(authenticate);
router.get("/", authorize("admin"), validate(userListSchema), getUsers);
router.post("/", authorize("admin"), validate(createUserSchema), createUser);
export default router;
