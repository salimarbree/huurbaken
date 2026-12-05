import { LEAD_STATUSES, validateLead, type LeadStatus } from "@/lib/lead";

export { validateLead };
export type { LeadStatus };

export function parseLeadStatus(value: unknown): LeadStatus | "" {
  const text = typeof value === "string" ? value : "";
  return LEAD_STATUSES.includes(text as LeadStatus) ? (text as LeadStatus) : "";
}

export function parseLeadId(value: string): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export function parseLeadQuery(url: URL) {
  return {
    q: (url.searchParams.get("q") ?? "").trim().slice(0, 80),
    status: parseLeadStatus(url.searchParams.get("status")),
  };
}
