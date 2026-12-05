"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { createSession, destroySession, getSession, verifyCredentials } from "@/lib/auth";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/lead";
import { deleteLeadById, setLeadStatus } from "@/server/modules/leads/leads.service";

export type LoginState = { error: "invalid" | "locked" | null };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 6;
const attempts = new Map<string, { count: number; resetAt: number }>();

function isLocked(key: string): boolean {
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  current.count += 1;
  if (attempts.size > 2000) attempts.clear();
  return current.count > MAX_ATTEMPTS;
}

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const forwarded = (await headers()).get("x-forwarded-for");
  const key = forwarded?.split(",")[0]?.trim() || "local";

  if (isLocked(key)) {
    return { error: "locked" };
  }

  const valid = await verifyCredentials(username, password);
  if (!valid) {
    return { error: "invalid" };
  }

  attempts.delete(key);
  await createSession(username);
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}

export async function updateStatusAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "");

  if (!Number.isInteger(id) || id <= 0) return;
  if (!LEAD_STATUSES.includes(status as LeadStatus)) return;

  await setLeadStatus(id, status as LeadStatus);
  revalidatePath("/admin");
  revalidatePath(`/admin/leads/${id}`);
}

export async function deleteLeadAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await deleteLeadById(id);
  revalidatePath("/admin");
  redirect("/admin");
}
