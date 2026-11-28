import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";
import { createUser as createUserService, listUsers } from "./user.service.js";

export const createUser = asyncHandler(async (req, res) => {
  const user = await createUserService(req.body);
  sendSuccess(res, { statusCode: 201, message: "User created", data: user });
});

export const getUsers = asyncHandler(async (req, res) => {
  const result = await listUsers(req.query);
  sendSuccess(res, {
    message: "Users retrieved",
    data: result.items,
    meta: result.meta,
  });
});
