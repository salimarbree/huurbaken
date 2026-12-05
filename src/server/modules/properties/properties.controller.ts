import type { NextRequest } from "next/server";

import { getSession } from "@/lib/auth";
import {
  jsonError,
  jsonOk,
  paginationMeta,
  readJsonBody,
  readPagination,
} from "@/server/http";
import { parsePropertyId, parsePropertyQuery } from "./properties.schema";
import {
  createProperty,
  deletePropertyById,
  getPropertyById,
  listProperties,
  updateProperty,
} from "./properties.service";

const publicFields = {
  id: true,
  slug: true,
  title: true,
  address: true,
  city: true,
  postalCode: true,
  propertyType: true,
  units: true,
  price: true,
  rent: true,
  image: true,
  status: true,
  featured: true,
} as const;

export async function listPropertiesController(request: NextRequest) {
  const url = new URL(request.url);
  const { page, perPage } = readPagination(url, { defaultPerPage: 12, maxPerPage: 48 });
  const { status, type, city } = parsePropertyQuery(url);

  const session = await getSession();
  const { items, total } = await listProperties({
    page,
    perPage,
    status,
    type,
    city,
    includeSold: Boolean(session),
  });

  return jsonOk(items, paginationMeta(total, page, perPage));
}

export async function createPropertyController(request: Request) {
  const session = await getSession();
  if (!session) return jsonError(401, "unauthorized");

  const payload = await readJsonBody(request);
  if (!payload) return jsonError(400, "invalid_json");

  const result = await createProperty(payload);
  if (!result.ok) return jsonError(400, "validation_failed", result.fields);

  return jsonOk(result.property, undefined, 201);
}

export async function getPropertyController(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const propertyId = parsePropertyId(id);
  if (!propertyId) return jsonError(400, "invalid_id");

  const property = await prismaSelect(propertyId);
  if (!property) return jsonError(404, "not_found");

  return jsonOk(property);
}

async function prismaSelect(id: number) {
  const { prisma } = await import("@/lib/db");
  return prisma.property.findUnique({ where: { id }, select: publicFields });
}

export async function updatePropertyController(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) return jsonError(401, "unauthorized");

  const { id } = await context.params;
  const propertyId = parsePropertyId(id);
  if (!propertyId) return jsonError(400, "invalid_id");

  const payload = await readJsonBody(request);
  if (!payload) return jsonError(400, "invalid_json");

  const existing = await getPropertyById(propertyId);
  if (!existing) return jsonError(404, "not_found");

  const result = await updateProperty(propertyId, {
    title: payload.title ?? existing.title,
    address: payload.address ?? existing.address,
    city: payload.city ?? existing.city,
    postalCode: payload.postalCode ?? existing.postalCode ?? "",
    propertyType: payload.propertyType ?? existing.propertyType,
    units: payload.units ?? existing.units,
    price: payload.price ?? existing.price,
    rent: payload.rent ?? existing.rent ?? "",
    image: payload.imageChoice ?? existing.image,
    status: payload.status ?? existing.status,
    featured: payload.featured ?? existing.featured,
  });
  if (!result.ok) return jsonError(400, "validation_failed", result.fields);

  return jsonOk(result.property);
}

export async function deletePropertyController(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) return jsonError(401, "unauthorized");

  const { id } = await context.params;
  const propertyId = parsePropertyId(id);
  if (!propertyId) return jsonError(400, "invalid_id");

  const existing = await getPropertyById(propertyId);
  if (!existing) return jsonError(404, "not_found");

  await deletePropertyById(propertyId);
  return jsonOk({ id: propertyId });
}
