"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function setAdminLanguage(formData: FormData): Promise<void> {
  const value = formData.get("lang") === "en" ? "en" : "nl";
  const nextRaw = typeof formData.get("next") === "string" ? String(formData.get("next")) : "/admin";
  const next = nextRaw.startsWith("/admin") ? nextRaw : "/admin";

  const store = await cookies();
  store.set("hb_admin_lang", value, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  revalidatePath("/admin", "layout");
  redirect(next);
}
