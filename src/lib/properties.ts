export const PROPERTY_STATUSES = ["available", "under-offer", "sold"] as const;

export type PropertyStatus = (typeof PROPERTY_STATUSES)[number];

export const PROPERTY_STATUS_LABELS: Record<PropertyStatus, string> = {
  available: "Beschikbaar",
  "under-offer": "Onder optie",
  sold: "Verkocht",
};

export const PROPERTY_TYPE_VALUES = [
  "house",
  "apartment",
  "multi",
  "commercial",
  "other",
] as const;

export const PROPERTY_TYPE_LABELS: Record<string, string> = {
  house: "Eengezinswoning",
  apartment: "Appartement",
  multi: "Meergezinswoning",
  commercial: "Winkel- of bedrijfspand",
  other: "Anders",
};

export const PROPERTY_IMAGE_OPTIONS = [
  { value: "/images/case-utrecht.jpg", label: "Grachtenpand · Utrecht" },
  { value: "/images/case-rotterdam.jpg", label: "Appartementengebouw · Rotterdam" },
  { value: "/images/case-eindhoven.jpg", label: "Rijtjeswoning · Eindhoven" },
  { value: "/images/case-amsterdam.jpg", label: "Winkelpand · Amsterdam" },
  { value: "/images/facade.jpg", label: "Bakstenen gevel" },
  { value: "/images/interior.jpg", label: "Verhuurd interieur" },
  { value: "/images/hero.jpg", label: "Grachtenpanden" },
];

export function isPropertyImage(value: string): boolean {
  return PROPERTY_IMAGE_OPTIONS.some((option) => option.value === value);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

export async function uniqueSlug(
  base: string,
  exists: (slug: string) => Promise<boolean>,
  fallback = "pand",
): Promise<string> {
  const start = slugify(base) || fallback;
  if (!(await exists(start))) return start;

  for (let index = 2; index < 50; index += 1) {
    const candidate = `${start.slice(0, 55)}-${index}`;
    if (!(await exists(candidate))) return candidate;
  }

  return `${start.slice(0, 48)}-${Date.now().toString(36)}`;
}
