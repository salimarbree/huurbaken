import { cookies } from "next/headers";

import { readSessionValue } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { leadReference } from "@/lib/lead";

export const dynamic = "force-dynamic";

function cell(value: unknown): string {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET() {
  const store = await cookies();
  const session = readSessionValue(store.get("hb_admin")?.value);
  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }

  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });

  const header = [
    "reference",
    "created",
    "name",
    "email",
    "phone",
    "street",
    "postal_code",
    "city",
    "property_type",
    "units",
    "occupancy",
    "monthly_rent",
    "asking_price",
    "status",
    "property_slug",
    "property_title",
    "locale",
    "message",
  ];

  const rows = leads.map((lead) =>
    [
      leadReference(lead.id),
      lead.createdAt.toISOString(),
      lead.name,
      lead.email,
      lead.phone,
      lead.street,
      lead.postalCode,
      lead.city,
      lead.propertyType,
      lead.units,
      lead.occupancy,
      lead.monthlyRent,
      lead.askingPrice,
      lead.status,
      lead.propertySlug,
      lead.propertyTitle,
      lead.locale,
      lead.message,
    ]
      .map(cell)
      .join(","),
  );

  const csv = `\uFEFF${header.join(",")}\r\n${rows.join("\r\n")}\r\n`;
  const stamp = new Date().toISOString().slice(0, 10);

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="huurbaken-leads-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
