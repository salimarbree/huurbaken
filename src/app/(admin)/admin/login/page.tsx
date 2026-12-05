import Link from "next/link";
import { redirect } from "next/navigation";

import Logo from "@/components/Logo";
import { getSession } from "@/lib/auth";

import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");

  return (
    <main className="flex min-h-screen items-center justify-center bg-sand/40 px-5 py-16">
      <div className="w-full max-w-md">
        <div className="rounded-4xl border border-line bg-white p-7 shadow-card sm:p-9">
          <Logo href="/admin" size="sm" />
          <h1 className="mt-6 text-2xl font-semibold">Lead dashboard</h1>
          <p className="mt-1.5 text-sm text-forest/60">
            Intern systeem. Alleen voor medewerkers van Huurbaken.
          </p>

          <LoginForm />

          <p className="mt-6 rounded-xl bg-sand/60 px-4 py-3 text-xs text-forest/60">
            Demo-account: <span className="font-semibold text-forest">admin</span> /{" "}
            <span className="font-semibold text-forest">123456</span>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-forest/50">
          <Link href="/nl" className="underline underline-offset-2 hover:text-clay">
            Terug naar de website
          </Link>
        </p>
      </div>
    </main>
  );
}
