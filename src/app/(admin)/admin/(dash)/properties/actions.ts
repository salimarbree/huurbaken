"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth";
import {
  createProperty,
  deletePropertyById,
  getPropertyById,
  updateProperty,
} from "@/server/modules/properties/properties.service";

function formToObject(formData: FormData): Record<string, unknown> {
  const values: Record<string, unknown> = {};
  for (const [key, value] of formData.entries()) {
    values[key] = value;
  }
  return values;
}

function revalidateSite(): void {
  revalidatePath("/nl");
  revalidatePath("/en");
  revalidatePath("/nl/contact");
  revalidatePath("/en/contact");
  revalidatePath("/admin/properties");
  revalidatePath("/admin");
}

export async function createPropertyAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const result = await createProperty(formToObject(formData));
  if (!result.ok) redirect("/admin/properties/new?error=fields");

  revalidateSite();
  redirect("/admin/properties");
}

export async function updatePropertyAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) redirect("/admin/properties");

  const existing = await getPropertyById(id);
  if (!existing) redirect("/admin/properties");

  const result = await updateProperty(id, formToObject(formData));
  if (!result.ok) redirect(`/admin/properties/${id}?error=fields`);

  revalidateSite();
  redirect("/admin/properties");
}

export async function deletePropertyAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) redirect("/admin/properties");

  const existing = await getPropertyById(id);
  if (!existing) redirect("/admin/properties");

  await deletePropertyById(id);
  revalidateSite();
  redirect("/admin/properties");
}

