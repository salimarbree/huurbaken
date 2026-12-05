import type { Prisma } from "@prisma/client";
import Link from "next/link";

import { formatDate } from "@/lib/format";
import { LEAD_STATUSES, leadReference, type LeadStatus } from "@/lib/lead";
import { prisma } from "@/lib/db";

import { updateStatusAction } from "../actions";

export const dynamic = "force-dynamic";

const statusLabels: Record<LeadStatus, string> = {
  new: "Nieuw",
  contacted: "Contact opgenomen",
  qualified: "Gekwalificeerd",
  closed: "Afgesloten",
};

const statusStyles: Record<LeadStatus, string> = {
  new: "bg-clay/10 text-[#A85A2F] border-clay/25",
  contacted: "bg-pine/10 text-pine border-pine/20",
  qualified: "bg-pine/15 text-[#124A3C] border-pine/30",
  closed: "bg-sand text-forest/60 border-line",
};

const propertyLabels: Record<string, string> = {
  house: "Eengezinswoning",
  apartment: "Appartement",
  multi: "Meergezinswoning",
  commercial: "Commercieel",
  other: "Anders",
};

type Search = {
  searchParams: Promise<{ q?: string; status?: string }>;
};

export default async function DashboardPage({ searchParams }: Search) {
  const { q, status } = await searchParams;
  const query = typeof q === "string" ? q.trim().slice(0, 80) : "";
  const activeStatus =
    status && LEAD_STATUSES.includes(status as LeadStatus) ? (status as LeadStatus) : "";

  const where: Prisma.LeadWhereInput = {};
  if (activeStatus) where.status = activeStatus;
  if (query) {
    where.OR = [
      { name: { contains: query } },
      { email: { contains: query } },
      { city: { contains: query } },
      { postalCode: { contains: query } },
      { street: { contains: query } },
    ];
  }

  const [leads, total, grouped] = await Promise.all([
    prisma.lead.findMany({ where, orderBy: { createdAt: "desc" }, take: 200 }),
    prisma.lead.count(),
    prisma.lead.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);

  const counts = new Map<string, number>(grouped.map((row) => [row.status, row._count._all]));
  const open = total - (counts.get("closed") ?? 0);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">Aanvragen</h1>
          <p className="mt-1 text-sm text-forest/60">
            Alle eigenaren die via de website een bod hebben aangevraagd.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/properties"
            className="rounded-full border border-line bg-white px-4 py-2.5 text-sm font-medium text-forest transition hover:border-forest hover:bg-sand/60"
          >
            Panden beheren
          </Link>
          <a
            href="/admin/leads.csv"
            className="rounded-full bg-forest px-4 py-2.5 text-sm font-medium text-cream transition hover:bg-ink"
          >
            Exporteer CSV
          </a>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Totaal", value: total },
          { label: "Open", value: open },
          { label: "Nieuw", value: counts.get("new") ?? 0 },
          { label: "Gekwalificeerd", value: counts.get("qualified") ?? 0 },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-line bg-white px-4 py-3.5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-forest/45">
              {item.label}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-ink">{item.value}</p>
          </div>
        ))}
      </div>

      <form method="get" className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="q" className="field-label">
            Zoeken
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Naam, e-mail, plaats of postcode"
            className="field-input"
          />
        </div>
        <div className="sm:w-52">
          <label htmlFor="status" className="field-label">
            Status
          </label>
          <select id="status" name="status" defaultValue={activeStatus} className="field-input">
            <option value="">Alle statussen</option>
            {LEAD_STATUSES.map((value) => (
              <option key={value} value={value}>
                {statusLabels[value]}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-primary sm:w-auto">
          Filteren
        </button>
      </form>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
        {leads.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-forest/60">
            Geen aanvragen gevonden.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[52rem] text-left text-sm">
              <thead className="border-b border-line bg-sand/40 text-[0.68rem] uppercase tracking-[0.12em] text-forest/50">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Referentie</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Eigenaar</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Pand</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Ontvangen</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {leads.map((lead) => (
                  <tr key={lead.id} className="align-top hover:bg-sand/25">
                    <td className="px-4 py-4 font-medium text-forest/80">
                      <Link href={`/admin/leads/${lead.id}`} className="hover:text-clay">
                        {leadReference(lead.id)}
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <Link href={`/admin/leads/${lead.id}`} className="font-medium text-ink hover:text-clay">
                        {lead.name}
                      </Link>
                      <p className="text-xs text-forest/55">{lead.email}</p>
                      <p className="text-xs text-forest/45">{lead.phone}</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-forest/80">{propertyLabels[lead.propertyType] ?? lead.propertyType}</p>
                      <p className="text-xs text-forest/55">
                        {lead.city} · {lead.postalCode}
                      </p>
                      <p className="text-xs text-forest/45">
                        {lead.units} {lead.units === 1 ? "eenheid" : "eenheden"}
                      </p>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-forest/70">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 text-[0.7rem] font-semibold ${
                          statusStyles[lead.status as LeadStatus] ?? statusStyles.new
                        }`}
                      >
                        {statusLabels[lead.status as LeadStatus] ?? lead.status}
                      </span>
                      <form action={updateStatusAction} className="mt-2 flex items-center gap-1.5">
                        <input type="hidden" name="id" value={lead.id} />
                        <select
                          name="status"
                          defaultValue={lead.status}
                          aria-label="Status wijzigen"
                          className="rounded-lg border border-line bg-white px-2 py-1.5 text-xs"
                        >
                          {LEAD_STATUSES.map((value) => (
                            <option key={value} value={value}>
                              {statusLabels[value]}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="rounded-lg bg-forest px-2.5 py-1.5 text-xs font-semibold text-cream transition hover:bg-ink"
                        >
                          Ok
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
