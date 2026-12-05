import { cookies } from "next/headers";

import { adminEn, adminNl, type AdminDict } from "@/i18n/admin";

export async function getAdminLocale(): Promise<"nl" | "en"> {
  const store = await cookies();
  return store.get("hb_admin_lang")?.value === "en" ? "en" : "nl";
}

export async function getAdminDict(): Promise<AdminDict> {
  const locale = await getAdminLocale();
  return locale === "en" ? adminEn : adminNl;
}
