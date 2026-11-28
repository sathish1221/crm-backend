import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";
import { getDashboardStats } from "./dashboard.service.js";

export const dashboardStats = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: "Dashboard statistics retrieved",
    data: await getDashboardStats(),
  });
});
