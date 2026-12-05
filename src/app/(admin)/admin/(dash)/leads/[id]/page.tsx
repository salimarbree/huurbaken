import Link from "next/link";
import { notFound } from "next/navigation";

import { formatDateTime, formatEuro } from "@/lib/format";
import { LEAD_STATUSES, leadReference, type LeadStatus } from "@/lib/lead";
import { getLeadById } from "@/server/modules/leads/leads.service";

import { deleteLeadAction, updateStatusAction } from "../../../actions";
import { getAdminDict } from "../../../admin-locale";

export const dynamic = "force-dynamic";

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const leadId = Number(id);
  if (!Number.isInteger(leadId) || leadId <= 0) notFound();

  const lead = await getLeadById(leadId);
  if (!lead) notFound();

  const dict = await getAdminDict();

  const rows: { label: string; value: string; href?: string }[] = [
    { label: dict.name, value: lead.name },
    { label: dict.email, value: lead.email, href: `mailto:${lead.email}` },
    { label: dict.phone, value: lead.phone, href: `tel:${lead.phone.replace(/\s/g, "")}` },
    { label: dict.address, value: lead.street ?? "—" },
    { label: dict.postalCodeCity, value: `${lead.postalCode} ${lead.city}` },
    {
      label: dict.propertyType,
      value: dict.propertyTypes[lead.propertyType] ?? lead.propertyType,
    },
    { label: dict.units, value: String(lead.units) },
    {
      label: dict.occupancy,
      value: dict.occupancyLabels[lead.occupancy as keyof typeof dict.occupancyLabels] ?? lead.occupancy,
    },
    { label: dict.monthlyRent, value: formatEuro(lead.monthlyRent) },
    { label: dict.askingPrice, value: formatEuro(lead.askingPrice) },
    { label: dict.requestLanguage, value: lead.locale.toUpperCase() },
    { label: dict.receivedAt, value: formatDateTime(lead.createdAt) },
  ];

  return (
    <div>
      <Link href="/admin" className="text-sm font-medium text-forest/60 transition hover:text-clay">
        {dict.backToLeads}
      </Link>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-clay">
            {leadReference(lead.id)}
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">{lead.name}</h1>
        </div>
        <span className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-forest/70">
          {dict.statuses[lead.status as LeadStatus] ?? lead.status}
        </span>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <dl className="divide-y divide-line">
            {lead.propertyTitle && (
              <div className="grid gap-1 px-5 py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-4">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-forest/45 sm:pt-0.5">
                  {dict.chosenProperty}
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
            <h2 className="text-sm font-semibold">{dict.changeStatus}</h2>
            <form action={updateStatusAction} className="mt-3 space-y-2.5">
              <input type="hidden" name="id" value={lead.id} />
              <select
                name="status"
                defaultValue={lead.status}
                aria-label={dict.status}
                className="field-input"
              >
                {LEAD_STATUSES.map((value) => (
                  <option key={value} value={value}>
                    {dict.statuses[value]}
                  </option>
                ))}
              </select>
              <button type="submit" className="btn-primary w-full">
                {dict.save}
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-sm font-semibold">{dict.note}</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-forest/75">
              {lead.message ?? dict.noNote}
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-sm font-semibold">{dict.deleteLeadTitle}</h2>
            <p className="mt-1 text-xs text-forest/55">{dict.deleteLeadBody}</p>
            <form action={deleteLeadAction} className="mt-3">
              <input type="hidden" name="id" value={lead.id} />
              <button
                type="submit"
                className="w-full rounded-full border border-[#BC4A2A]/30 px-4 py-2.5 text-sm font-semibold text-[#A8401F] transition hover:bg-[#BC4A2A]/5"
              >
                {dict.deleteLead}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
