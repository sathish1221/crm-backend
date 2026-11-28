import { Lead } from "./lead.model.js";
import { Company } from "../companies/company.model.js";
import { getActiveUserOrThrow } from "../users/user.service.js";
import { AppError } from "../../utils/AppError.js";
import { getPagination, paginationMeta } from "../../utils/pagination.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function validateReferences({ assignedTo, company }) {
  if (assignedTo) await getActiveUserOrThrow(assignedTo);
  if (company) {
    const exists = await Company.exists({ _id: company });
    if (!exists) throw new AppError("Company not found", 404);
  }
}

export async function createLead(payload, userId) {
  await validateReferences(payload);
  const lead = await Lead.create({ ...payload, createdBy: userId });
  return lead.populate([
    { path: "assignedTo", select: "name email" },
    { path: "company", select: "name industry location" },
  ]);
}

export async function listLeads(query) {
  const { page, limit, skip } = getPagination(query);
  const filter = { deletedAt: null };
  if (query.status) filter.status = query.status;
  if (query.company) filter.company = query.company;
  if (query.assignedTo) filter.assignedTo = query.assignedTo;
  if (query.search) {
    const regex = new RegExp(escapeRegex(query.search), "i");
    filter.$or = [{ name: regex }, { email: regex }, { phone: regex }];
  }

  const sort = {
    [query.sortBy || "createdAt"]: query.order === "asc" ? 1 : -1,
  };
  const [items, total] = await Promise.all([
    Lead.find(filter)
      .populate("assignedTo", "name email")
      .populate("company", "name industry location")
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Lead.countDocuments(filter),
  ]);
  return { items, meta: paginationMeta({ page, limit, total }) };
}

export async function getLead(id) {
  const lead = await Lead.findOne({ _id: id, deletedAt: null })
    .populate("assignedTo", "name email")
    .populate("company", "name industry location");
  if (!lead) throw new AppError("Lead not found", 404);
  return lead;
}

export async function updateLead(id, payload) {
  await validateReferences(payload);
  const lead = await Lead.findOneAndUpdate(
    { _id: id, deletedAt: null },
    payload,
    {
      new: true,
      runValidators: true,
    },
  )
    .populate("assignedTo", "name email")
    .populate("company", "name industry location");
  if (!lead) throw new AppError("Lead not found", 404);
  return lead;
}

export async function updateLeadStatus(id, status) {
  const lead = await Lead.findOneAndUpdate(
    { _id: id, deletedAt: null },
    { status },
    {
      new: true,
      runValidators: true,
    },
  );
  if (!lead) throw new AppError("Lead not found", 404);
  return lead;
}

export async function softDeleteLead(id) {
  const lead = await Lead.findOneAndUpdate(
    { _id: id, deletedAt: null },
    { deletedAt: new Date() },
    { new: true },
  );
  if (!lead) throw new AppError("Lead not found", 404);
  return lead;
}
