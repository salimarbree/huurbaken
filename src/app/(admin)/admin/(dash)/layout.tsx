import Link from "next/link";
import { redirect } from "next/navigation";

import Logo from "@/components/Logo";
import { getSession } from "@/lib/auth";

import { logoutAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-4">
            <Logo href="/admin" size="sm" />
            <span className="hidden rounded-full bg-sand px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-forest/60 sm:inline">
              Leads
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="hidden text-sm font-medium text-forest/70 transition hover:text-clay sm:inline"
            >
              Leads
            </Link>
            <Link
              href="/admin/properties"
              className="hidden text-sm font-medium text-forest/70 transition hover:text-clay sm:inline"
            >
              Panden
            </Link>
            <Link
              href="/nl"
              className="text-sm font-medium text-forest/70 transition hover:text-clay"
            >
              Website
            </Link>
            <span className="hidden text-sm text-forest/40 sm:inline">
              {session.username}
            </span>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full border border-line px-4 py-2 text-sm font-medium text-forest transition hover:border-forest hover:bg-sand/60"
              >
                Uitloggen
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-10">{children}</main>
    </div>
  );
}
