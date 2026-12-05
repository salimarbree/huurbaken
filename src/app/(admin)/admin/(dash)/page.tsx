import Link from "next/link";

import { formatDate } from "@/lib/format";
import { LEAD_STATUSES, leadReference, type LeadStatus } from "@/lib/lead";
import { leadTotals, listLeads } from "@/server/modules/leads/leads.service";

import { updateStatusAction } from "../actions";
import { getAdminDict } from "../admin-locale";

export const dynamic = "force-dynamic";

const statusStyles: Record<LeadStatus, string> = {
  new: "bg-clay/10 text-[#A85A2F] border-clay/25",
  contacted: "bg-pine/10 text-pine border-pine/20",
  qualified: "bg-pine/15 text-[#124A3C] border-pine/30",
  closed: "bg-sand text-forest/60 border-line",
};

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  const { q, status, page: pageParam } = await searchParams;
  const dict = await getAdminDict();

  const query = typeof q === "string" ? q.trim().slice(0, 80) : "";
  const activeStatus =
    status && LEAD_STATUSES.includes(status as LeadStatus) ? (status as LeadStatus) : "";
  const page = Math.max(1, Number(pageParam) || 1);
  const perPage = 10;

  const [{ items: leads, total }, totals] = await Promise.all([
    listLeads({ page, perPage, q: query, status: activeStatus || undefined }),
    leadTotals(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / perPage));

  const pageHref = (target: number) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (activeStatus) params.set("status", activeStatus);
    if (target > 1) params.set("page", String(target));
    const search = params.toString();
    return `/admin${search ? `?${search}` : ""}`;
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">{dict.leadsTitle}</h1>
          <p className="mt-1 text-sm text-forest/60">{dict.leadsSubtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/properties"
            className="rounded-full border border-line bg-white px-4 py-2.5 text-sm font-medium text-forest transition hover:border-forest hover:bg-sand/60"
          >
            {dict.manageProperties}
          </Link>
          <a
            href="/admin/leads.csv"
            className="rounded-full bg-forest px-4 py-2.5 text-sm font-medium text-cream transition hover:bg-ink"
          >
            {dict.exportCsv}
          </a>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: dict.total, value: totals.total },
          { label: dict.open, value: totals.open },
          { label: dict.newLeads, value: totals.counts.get("new") ?? 0 },
          { label: dict.qualified, value: totals.counts.get("qualified") ?? 0 },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-line bg-white px-4 py-3.5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-forest/45">
              {item.label}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">{item.value}</p>
          </div>
        ))}
      </div>

      <form
        method="get"
        className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label htmlFor="q" className="field-label">
            {dict.search}
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={query}
            placeholder={dict.searchPlaceholder}
            className="field-input"
          />
        </div>
        <div className="sm:w-52">
          <label htmlFor="status" className="field-label">
            {dict.statusFilter}
          </label>
          <select id="status" name="status" defaultValue={activeStatus} className="field-input">
            <option value="">{dict.allStatuses}</option>
            {LEAD_STATUSES.map((value) => (
              <option key={value} value={value}>
                {dict.statuses[value]}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-primary sm:w-auto">
          {dict.filter}
        </button>
      </form>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
        {leads.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-forest/60">{dict.emptyLeads}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[58rem] text-left text-sm">
              <thead className="border-b border-line bg-sand/40 text-[0.68rem] uppercase tracking-[0.12em] text-forest/50">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">{dict.reference}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{dict.owner}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{dict.property}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{dict.languageCol}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{dict.received}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{dict.status}</th>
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
                      <p className="text-forest/80">
                        {dict.propertyTypes[lead.propertyType] ?? lead.propertyType}
                      </p>
                      <p className="text-xs text-forest/55">
                        {lead.city} · {lead.postalCode}
                      </p>
                      <p className="text-xs text-forest/45">
                        {lead.units} {lead.units === 1 ? dict.unitsOne : dict.unitsMany}
                      </p>
                      {lead.propertyTitle && (
                        <p className="mt-1 text-xs font-medium text-clay">{lead.propertyTitle}</p>
                      )}
                    </td>
                    <td className="px-4 py-4 text-xs font-bold uppercase text-forest/60">
                      {lead.locale}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-forest/70">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 text-[0.7rem] font-semibold ${
                          statusStyles[lead.status as LeadStatus] ?? statusStyles.new
                        }`}
                      >
                        {dict.statuses[lead.status as LeadStatus] ?? lead.status}
                      </span>
                      <form action={updateStatusAction} className="mt-2 flex items-center gap-1.5">
                        <input type="hidden" name="id" value={lead.id} />
                        <select
                          name="status"
                          defaultValue={lead.status}
                          aria-label={dict.changeStatus}
                          className="rounded-lg border border-line bg-white px-2 py-1.5 text-xs"
                        >
                          {LEAD_STATUSES.map((value) => (
                            <option key={value} value={value}>
                              {dict.statuses[value]}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="rounded-lg bg-forest px-2.5 py-1.5 text-xs font-semibold text-cream transition hover:bg-ink"
                        >
                          {dict.save}
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
          <p className="text-xs text-forest/55">
            {dict.page} {page} {dict.of} {totalPages} · {total} {dict.reference.toLowerCase()}
          </p>
          <div className="flex items-center gap-2">
            {page > 1 && (
              <Link
                href={pageHref(page - 1)}
                className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-forest transition hover:bg-sand/60"
              >
                {dict.previous}
              </Link>
            )}
            {page < totalPages && (
              <Link
                href={pageHref(page + 1)}
                className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-forest transition hover:bg-sand/60"
              >
                {dict.next}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
