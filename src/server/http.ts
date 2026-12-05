import { NextResponse } from "next/server";

export type Pagination = {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
};

export function jsonOk(data: unknown, pagination?: Pagination, status = 200) {
  return NextResponse.json(
    pagination ? { ok: true, data, pagination } : { ok: true, data },
    { status },
  );
}

export function jsonError(status: number, error: string, fields?: string[]) {
  return NextResponse.json(
    fields && fields.length > 0 ? { ok: false, error, fields } : { ok: false, error },
    { status },
  );
}

export function readPagination(
  url: URL,
  options: { defaultPerPage?: number; maxPerPage?: number } = {},
): { page: number; perPage: number; skip: number } {
  const defaultPerPage = options.defaultPerPage ?? 10;
  const maxPerPage = options.maxPerPage ?? 50;

  const rawPage = Number(url.searchParams.get("page"));
  const rawPerPage = Number(url.searchParams.get("perPage"));

  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
  const perPage =
    Number.isFinite(rawPerPage) && rawPerPage >= 1
      ? Math.min(maxPerPage, Math.floor(rawPerPage))
      : defaultPerPage;

  return { page, perPage, skip: (page - 1) * perPage };
}

export function paginationMeta(total: number, page: number, perPage: number): Pagination {
  const totalPages = Math.max(1, Math.ceil(total / perPage));

  return {
    page,
    perPage,
    total,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

export async function readJsonBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const payload = (await request.json()) as unknown;
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;
    return payload as Record<string, unknown>;
  } catch {
    return null;
  }
}
