import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendSuccess } from "../../utils/apiResponse.js";
import * as service from "./lead.service.js";

export const createLead = asyncHandler(async (req, res) => {
  const lead = await service.createLead(req.body, req.user.id);
  sendSuccess(res, { statusCode: 201, message: "Lead created", data: lead });
});
export const listLeads = asyncHandler(async (req, res) => {
  const result = await service.listLeads(req.query);
  sendSuccess(res, {
    message: "Leads retrieved",
    data: result.items,
    meta: result.meta,
  });
});
export const getLead = asyncHandler(async (req, res) => {
  sendSuccess(res, { data: await service.getLead(req.params.id) });
});
export const updateLead = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: "Lead updated",
    data: await service.updateLead(req.params.id, req.body),
  });
});
export const updateLeadStatus = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: "Lead status updated",
    data: await service.updateLeadStatus(req.params.id, req.body.status),
  });
});
export const deleteLead = asyncHandler(async (req, res) => {
  await service.softDeleteLead(req.params.id);
  sendSuccess(res, { message: "Lead deleted" });
});
