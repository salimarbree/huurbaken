import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { leadReference, validateLead } from "@/lib/lead";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const current = hits.get(key);

  if (!current || current.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  current.count += 1;
  if (hits.size > 5000) hits.clear();
  return current.count > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const key = forwarded?.split(",")[0]?.trim() || "local";

  if (rateLimited(key)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Hidden honeypot field: real visitors never fill this in.
  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return NextResponse.json({ ok: true, reference: leadReference(0) }, { status: 201 });
  }

  const validation = validateLead(payload);
  if (!validation.ok) {
    return NextResponse.json(
      { ok: false, fields: validation.fields },
      { status: 400 },
    );
  }

  try {
    const data = { ...validation.data };

    if (data.propertySlug) {
      const property = await prisma.property.findUnique({
        where: { slug: data.propertySlug },
        select: { title: true },
      });
      if (property) {
        data.propertyTitle = property.title;
      } else {
        data.propertySlug = null;
      }
    }

    const lead = await prisma.lead.create({ data });
    return NextResponse.json(
      { ok: true, reference: leadReference(lead.id) },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to store lead", error);
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
