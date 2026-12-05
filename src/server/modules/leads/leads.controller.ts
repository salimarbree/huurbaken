import type { NextRequest } from "next/server";

import { getSession } from "@/lib/auth";
import { leadReference } from "@/lib/lead";
import {
  jsonError,
  jsonOk,
  paginationMeta,
  readJsonBody,
  readPagination,
} from "@/server/http";
import { clientKey, createRateLimiter } from "@/server/rate-limit";
import { parseLeadId, parseLeadQuery, parseLeadStatus } from "./leads.schema";
import {
  createLead,
  deleteLeadById,
  getLeadById,
  listLeads,
  setLeadStatus,
} from "./leads.service";

const publicLimiter = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 8 });

export async function listLeadsController(request: NextRequest) {
  const session = await getSession();
  if (!session) return jsonError(401, "unauthorized");

  const url = new URL(request.url);
  const { page, perPage } = readPagination(url);
  const { q, status } = parseLeadQuery(url);

  const { items, total } = await listLeads({ page, perPage, q, status });

  return jsonOk(items, paginationMeta(total, page, perPage));
}

export async function createLeadController(request: Request) {
  if (publicLimiter(clientKey(request))) {
    return jsonError(429, "rate_limited");
  }

  const payload = await readJsonBody(request);
  if (!payload) return jsonError(400, "invalid_json");

  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return jsonOk({ reference: leadReference(0) }, undefined, 201);
  }

  const result = await createLead(payload);

  if (!result.ok) {
    return jsonError(400, "validation_failed", result.fields);
  }

  return jsonOk({ reference: leadReference(result.lead.id) }, undefined, 201);
}

export async function getLeadController(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) return jsonError(401, "unauthorized");

  const { id } = await context.params;
  const leadId = parseLeadId(id);
  if (!leadId) return jsonError(400, "invalid_id");

  const lead = await getLeadById(leadId);
  if (!lead) return jsonError(404, "not_found");

  return jsonOk(lead);
}

export async function updateLeadController(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) return jsonError(401, "unauthorized");

  const { id } = await context.params;
  const leadId = parseLeadId(id);
  if (!leadId) return jsonError(400, "invalid_id");

  const payload = await readJsonBody(request);
  if (!payload) return jsonError(400, "invalid_json");

  const status = parseLeadStatus(payload.status);
  if (!status) return jsonError(400, "invalid_status");

  const lead = await getLeadById(leadId);
  if (!lead) return jsonError(404, "not_found");

  const updated = await setLeadStatus(leadId, status);
  return jsonOk(updated);
}

export async function deleteLeadController(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) return jsonError(401, "unauthorized");

  const { id } = await context.params;
  const leadId = parseLeadId(id);
  if (!leadId) return jsonError(400, "invalid_id");

  const lead = await getLeadById(leadId);
  if (!lead) return jsonError(404, "not_found");

  await deleteLeadById(leadId);
  return jsonOk({ id: leadId });
}
