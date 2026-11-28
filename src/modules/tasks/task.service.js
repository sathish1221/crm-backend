import { Task } from "./task.model.js";
import { Lead } from "../leads/lead.model.js";
import { getActiveUserOrThrow } from "../users/user.service.js";
import { AppError } from "../../utils/AppError.js";
import { getPagination, paginationMeta } from "../../utils/pagination.js";

async function validateTaskReferences({ lead, assignedTo }) {
  if (lead) {
    const leadExists = await Lead.exists({ _id: lead, deletedAt: null });
    if (!leadExists) throw new AppError("Active lead not found", 404);
  }
  if (assignedTo) await getActiveUserOrThrow(assignedTo);
}

export async function createTask(payload, userId) {
  await validateTaskReferences(payload);
  const task = await Task.create({ ...payload, createdBy: userId });
  return task.populate([
    { path: "lead", select: "name email status" },
    { path: "assignedTo", select: "name email" },
  ]);
}

export async function listTasks(query, currentUser) {
  const { page, limit, skip } = getPagination(query);
  const filter = {};
  // Standard users only see their own assigned tasks.
  if (currentUser.role !== "admin") filter.assignedTo = currentUser.id;
  else if (query.assignedTo) filter.assignedTo = query.assignedTo;

  if (query.status) filter.status = query.status;
  if (query.lead) filter.lead = query.lead;

  if (query.due === "today") {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    filter.dueDate = { $gte: start, $lt: end };
  } else if (query.due === "overdue") {
    filter.dueDate = { $lt: new Date() };
    filter.status = { $ne: "completed" };
  }

  const [items, total] = await Promise.all([
    Task.find(filter)
      .populate("lead", "name email status")
      .populate("assignedTo", "name email")
      .sort({ dueDate: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Task.countDocuments(filter),
  ]);
  return { items, meta: paginationMeta({ page, limit, total }) };
}

export async function updateTask(id, payload) {
  await validateTaskReferences(payload);
  const task = await Task.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  })
    .populate("lead", "name email status")
    .populate("assignedTo", "name email");
  if (!task) throw new AppError("Task not found", 404);
  return task;
}

export async function updateTaskStatus(id, status, currentUser) {
  const filter = { _id: id };
  if (currentUser.role !== "admin") filter.assignedTo = currentUser.id;

  const task = await Task.findOneAndUpdate(
    filter,
    { status },
    { new: true, runValidators: true },
  )
    .populate("lead", "name email status")
    .populate("assignedTo", "name email");

  if (!task)
    throw new AppError("Task not found or you are not the assigned user", 404);
  return task;
}
