import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";
import * as service from "./company.service.js";

export const createCompany = asyncHandler(async (req, res) => {
  const company = await service.createCompany(req.body, req.user.id);
  sendSuccess(res, {
    statusCode: 201,
    message: "Company created",
    data: company,
  });
});
export const listCompanies = asyncHandler(async (req, res) => {
  const result = await service.listCompanies(req.query);
  sendSuccess(res, {
    message: "Companies retrieved",
    data: result.items,
    meta: result.meta,
  });
});
export const getCompany = asyncHandler(async (req, res) => {
  sendSuccess(res, { data: await service.getCompany(req.params.id) });
});
export const updateCompany = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: "Company updated",
    data: await service.updateCompany(req.params.id, req.body),
  });
});
export const getCompanyLeads = asyncHandler(async (req, res) => {
  const result = await service.getCompanyLeads(req.params.id, req.query);
  sendSuccess(res, { data: result.items, meta: result.meta });
});
