import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/db";
import type { LeadStatus } from "@/lib/lead";
import { validateLead } from "./leads.schema";

export type LeadListQuery = {
  page: number;
  perPage: number;
  status?: string;
  q?: string;
};

export async function listLeads({ page, perPage, status, q }: LeadListQuery) {
  const where: Prisma.LeadWhereInput = {};

  if (status) where.status = status;
  if (q) {
    where.OR = [
      { name: { contains: q } },
      { email: { contains: q } },
      { city: { contains: q } },
      { postalCode: { contains: q } },
      { street: { contains: q } },
      { propertyTitle: { contains: q } },
    ];
  }

  const [items, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * perPage,
      take: perPage,
    }),
    prisma.lead.count({ where }),
  ]);

  return { items, total };
}

export async function getLeadById(id: number) {
  return prisma.lead.findUnique({ where: { id } });
}

export async function createLead(input: Record<string, unknown>) {
  const validation = validateLead(input);
  if (!validation.ok) {
    return { ok: false as const, fields: validation.fields };
  }

  const data = { ...validation.data };

  if (data.propertySlug) {
    const property = await prisma.property.findUnique({
      where: { slug: data.propertySlug },
      select: { title: true },
    });
    if (property) {
      data.propertyTitle = property.title;
    } else {
      data.propertySlug = null;
    }
  }

  const lead = await prisma.lead.create({ data });
  return { ok: true as const, lead };
}

export async function setLeadStatus(id: number, status: LeadStatus) {
  return prisma.lead.update({ where: { id }, data: { status } });
}

export async function deleteLeadById(id: number) {
  return prisma.lead.delete({ where: { id } });
}

export async function leadTotals() {
  const [total, grouped] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);

  const counts = new Map<string, number>(
    grouped.map((row) => [row.status, row._count._all]),
  );

  return {
    total,
    open: total - (counts.get("closed") ?? 0),
    counts,
  };
}
