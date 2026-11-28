import { Company } from "./company.model.js";
import { Lead } from "../leads/lead.model.js";
import { AppError } from "../../utils/AppError.js";
import { getPagination, paginationMeta } from "../../utils/pagination.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function createCompany(payload, userId) {
  return Company.create({ ...payload, createdBy: userId });
}

export async function listCompanies(query) {
  const { page, limit, skip } = getPagination(query);
  const filter = {};
  if (query.search) {
    const regex = new RegExp(escapeRegex(query.search), "i");
    filter.$or = [{ name: regex }, { industry: regex }, { location: regex }];
  }
  const [items, total] = await Promise.all([
    Company.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Company.countDocuments(filter),
  ]);
  return { items, meta: paginationMeta({ page, limit, total }) };
}

export async function getCompany(id) {
  const company = await Company.findById(id).lean();
  if (!company) throw new AppError("Company not found", 404);
  return company;
}

export async function updateCompany(id, payload) {
  const company = await Company.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!company) throw new AppError("Company not found", 404);
  return company;
}

export async function getCompanyLeads(id, query) {
  await getCompany(id);
  const { page, limit, skip } = getPagination(query);
  const filter = { company: id, deletedAt: null };
  const [items, total] = await Promise.all([
    Lead.find(filter)
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Lead.countDocuments(filter),
  ]);
  return { items, meta: paginationMeta({ page, limit, total }) };
}
