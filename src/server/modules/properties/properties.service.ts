import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/db";
import { uniqueSlug } from "@/lib/properties";
import { parsePropertyInput } from "./properties.schema";

export type PropertyListQuery = {
  page: number;
  perPage: number;
  status?: string;
  type?: string;
  city?: string;
  includeSold?: boolean;
};

export async function listProperties({
  page,
  perPage,
  status,
  type,
  city,
  includeSold = false,
}: PropertyListQuery) {
  const where: Prisma.PropertyWhereInput = {};

  if (status) {
    where.status = status;
  } else if (!includeSold) {
    where.status = { in: ["available", "under-offer"] };
  }

  if (type) where.propertyType = type;
  if (city) where.city = city;

  const [items, total] = await Promise.all([
    prisma.property.findMany({
      where,
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      skip: (page - 1) * perPage,
      take: perPage,
    }),
    prisma.property.count({ where }),
  ]);

  return { items, total };
}

export async function getPropertyById(id: number) {
  return prisma.property.findUnique({ where: { id } });
}

export async function createProperty(input: Record<string, unknown>) {
  const parsed = parsePropertyInput(input);
  if (!parsed.ok) return { ok: false as const, fields: parsed.fields };

  const slug = await uniqueSlug(parsed.data.title, async (candidate) =>
    Boolean(await prisma.property.findUnique({ where: { slug: candidate }, select: { id: true } })),
  );

  const property = await prisma.property.create({ data: { ...parsed.data, slug } });
  return { ok: true as const, property };
}

export async function updateProperty(id: number, input: Record<string, unknown>) {
  const parsed = parsePropertyInput(input);
  if (!parsed.ok) return { ok: false as const, fields: parsed.fields };

  const property = await prisma.property.update({ where: { id }, data: parsed.data });
  return { ok: true as const, property };
}

export async function deletePropertyById(id: number) {
  return prisma.property.delete({ where: { id } });
}

export async function propertyTotals() {
  const [total, grouped] = await Promise.all([
    prisma.property.count(),
    prisma.property.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);

  const counts = new Map<string, number>(
    grouped.map((row) => [row.status, row._count._all]),
  );

  return { total, counts };
}
