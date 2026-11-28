import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";
import * as service from "./task.service.js";

export const createTask = asyncHandler(async (req, res) => {
  const task = await service.createTask(req.body, req.user.id);
  sendSuccess(res, { statusCode: 201, message: "Task created", data: task });
});
export const listTasks = asyncHandler(async (req, res) => {
  const result = await service.listTasks(req.query, req.user);
  sendSuccess(res, { data: result.items, meta: result.meta });
});
export const updateTask = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: "Task updated",
    data: await service.updateTask(req.params.id, req.body),
  });
});
export const updateTaskStatus = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: "Task status updated",
    data: await service.updateTaskStatus(
      req.params.id,
      req.body.status,
      req.user,
    ),
  });
});
