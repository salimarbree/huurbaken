"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { asString } from "@/lib/lead";
import {
  PROPERTY_STATUSES,
  PROPERTY_TYPE_VALUES,
  isPropertyImage,
  uniqueSlug,
} from "@/lib/properties";

type ParsedProperty = {
  title: string;
  address: string;
  city: string;
  postalCode: string | null;
  propertyType: string;
  units: number;
  price: number;
  rent: number | null;
  image: string;
  status: string;
  featured: boolean;
};

function parseProperty(formData: FormData): ParsedProperty | null {
  const title = asString(formData.get("title"), 120);
  const address = asString(formData.get("address"), 160);
  const city = asString(formData.get("city"), 100);
  const postalCode = asString(formData.get("postalCode"), 12).toUpperCase();
  const propertyType = asString(formData.get("propertyType"), 30);
  const status = asString(formData.get("status"), 20);
  const image = asString(formData.get("image"), 200);
  const units = Number(formData.get("units") ?? 1);
  const price = Number(formData.get("price"));
  const rentRaw = Number(formData.get("rent"));
  const featured = formData.get("featured") === "on";

  const valid =
    title.length >= 3 &&
    address.length >= 3 &&
    city.length >= 2 &&
    propertyType &&
    PROPERTY_TYPE_VALUES.includes(propertyType as (typeof PROPERTY_TYPE_VALUES)[number]) &&
    PROPERTY_STATUSES.includes(status as (typeof PROPERTY_STATUSES)[number]) &&
    isPropertyImage(image) &&
    Number.isInteger(units) &&
    units >= 1 &&
    units <= 500 &&
    Number.isFinite(price) &&
    price > 0 &&
    price <= 100_000_000 &&
    (!rentRaw || (Number.isFinite(rentRaw) && rentRaw > 0 && rentRaw <= 1_000_000));

  if (!valid) return null;

  return {
    title,
    address,
    city,
    postalCode: postalCode || null,
    propertyType,
    units,
    price: Math.round(price),
    rent: rentRaw > 0 ? Math.round(rentRaw) : null,
    image,
    status,
    featured,
  };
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

  const parsed = parseProperty(formData);
  if (!parsed) redirect("/admin/properties/new?error=fields");

  const slug = await uniqueSlug(parsed.title, async (candidate) =>
    Boolean(await prisma.property.findUnique({ where: { slug: candidate }, select: { id: true } })),
  );

  await prisma.property.create({ data: { ...parsed, slug } });
  revalidateSite();
  redirect("/admin/properties");
}

export async function updatePropertyAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) redirect("/admin/properties");

  const parsed = parseProperty(formData);
  if (!parsed) redirect(`/admin/properties/${id}?error=fields`);

  await prisma.property.update({ where: { id }, data: parsed });
  revalidateSite();
  redirect("/admin/properties");
}

export async function deletePropertyAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) redirect("/admin/properties");

  await prisma.property.delete({ where: { id } });
  revalidateSite();
  redirect("/admin/properties");
}

