import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";
import { login } from "./auth.service.js";

export const loginController = asyncHandler(async (req, res) => {
  const result = await login(req.body);
  sendSuccess(res, { message: "Login successful", data: result });
});

export const meController = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: "Current user retrieved",
    data: { id: req.user.id, name: req.user.name, email: req.user.email, role: req.user.role }
  });
});
