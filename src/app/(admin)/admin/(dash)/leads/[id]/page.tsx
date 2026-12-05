import Link from "next/link";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/db";
import { formatDateTime, formatEuro } from "@/lib/format";
import { LEAD_STATUSES, leadReference, type LeadStatus } from "@/lib/lead";

import { deleteLeadAction, updateStatusAction } from "../../../actions";

export const dynamic = "force-dynamic";

const statusLabels: Record<LeadStatus, string> = {
  new: "Nieuw",
  contacted: "Contact opgenomen",
  qualified: "Gekwalificeerd",
  closed: "Afgesloten",
};

const propertyLabels: Record<string, string> = {
  house: "Eengezinswoning",
  apartment: "Appartement",
  multi: "Meergezinswoning",
  commercial: "Commercieel",
  other: "Anders",
};

const occupancyLabels: Record<string, string> = {
  rented: "Volledig verhuurd",
  "partly-rented": "Deels verhuurd",
  vacant: "Leegstaand",
  ending: "Huur loopt binnenkort af",
};

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const leadId = Number(id);
  if (!Number.isInteger(leadId) || leadId <= 0) notFound();

  const lead = await prisma.lead.findUnique({ where: { id: leadId } });
  if (!lead) notFound();

  const rows: { label: string; value: string; href?: string }[] = [
    { label: "Naam", value: lead.name },
    { label: "E-mail", value: lead.email, href: `mailto:${lead.email}` },
    { label: "Telefoon", value: lead.phone, href: `tel:${lead.phone.replace(/\s/g, "")}` },
    { label: "Adres", value: lead.street ?? "—" },
    { label: "Postcode en plaats", value: `${lead.postalCode} ${lead.city}` },
    {
      label: "Type pand",
      value: propertyLabels[lead.propertyType] ?? lead.propertyType,
    },
    { label: "Aantal eenheden", value: String(lead.units) },
    { label: "Situatie", value: occupancyLabels[lead.occupancy] ?? lead.occupancy },
    { label: "Huuropbrengst per maand", value: formatEuro(lead.monthlyRent) },
    { label: "Gewenste prijs", value: formatEuro(lead.askingPrice) },
    { label: "Taal van de aanvraag", value: lead.locale.toUpperCase() },
    { label: "Ontvangen", value: formatDateTime(lead.createdAt) },
  ];

  return (
    <div>
      <Link href="/admin" className="text-sm font-medium text-forest/60 transition hover:text-clay">
        ← Terug naar overzicht
      </Link>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-clay">
            {leadReference(lead.id)}
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold sm:text-3xl">{lead.name}</h1>
        </div>
        <span className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-forest/70">
          {statusLabels[lead.status as LeadStatus] ?? lead.status}
        </span>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <dl className="divide-y divide-line">
            {lead.propertyTitle && (
              <div className="grid gap-1 px-5 py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-4">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-forest/45 sm:pt-0.5">
                  Gekozen pand
                </dt>
                <dd className="text-sm text-ink">
                  {lead.propertyTitle}
                  {lead.propertySlug && (
                    <p className="text-xs text-forest/45">{lead.propertySlug}</p>
                  )}
                </dd>
              </div>
            )}
            {rows.map((row) => (
              <div key={row.label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-4">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-forest/45 sm:pt-0.5">
                  {row.label}
                </dt>
                <dd className="text-sm text-ink">
                  {row.href ? (
                    <a href={row.href} className="underline underline-offset-2 hover:text-clay">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-sm font-semibold">Status wijzigen</h2>
            <form action={updateStatusAction} className="mt-3 space-y-2.5">
              <input type="hidden" name="id" value={lead.id} />
              <select
                name="status"
                defaultValue={lead.status}
                aria-label="Status"
                className="field-input"
              >
                {LEAD_STATUSES.map((value) => (
                  <option key={value} value={value}>
                    {statusLabels[value]}
                  </option>
                ))}
              </select>
              <button type="submit" className="btn-primary w-full">
                Opslaan
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-sm font-semibold">Toelichting</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-forest/75">
              {lead.message ?? "Geen toelichting gegeven."}
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-sm font-semibold">Verwijderen</h2>
            <p className="mt-1 text-xs text-forest/55">
              Verwijdert de aanvraag definitief. Dit kan niet worden teruggedraaid.
            </p>
            <form action={deleteLeadAction} className="mt-3">
              <input type="hidden" name="id" value={lead.id} />
              <button
                type="submit"
                className="w-full rounded-full border border-[#BC4A2A]/30 px-4 py-2.5 text-sm font-semibold text-[#A8401F] transition hover:bg-[#BC4A2A]/5"
              >
                Aanvraag verwijderen
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
