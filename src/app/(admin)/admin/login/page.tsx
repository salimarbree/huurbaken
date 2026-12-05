import Link from "next/link";
import { redirect } from "next/navigation";

import Logo from "@/components/Logo";
import { getSession } from "@/lib/auth";

import { getAdminDict, getAdminLocale } from "../admin-locale";
import { setAdminLanguage } from "../admin-language";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");

  const [dict, locale] = await Promise.all([getAdminDict(), getAdminLocale()]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-sand/40 px-5 py-16">
      <div className="w-full max-w-md">
        <div className="rounded-4xl border border-line bg-white p-7 shadow-card sm:p-9">
          <div className="flex items-center justify-between gap-4">
            <Logo href="/admin" size="sm" />
            <div className="flex gap-1">
              {(["nl", "en"] as const).map((code) => (
                <form key={code} action={setAdminLanguage}>
                  <input type="hidden" name="lang" value={code} />
                  <input type="hidden" name="next" value="/admin/login" />
                  <button
                    type="submit"
                    aria-pressed={locale === code}
                    className={`rounded-full px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider transition ${
                      locale === code
                        ? "bg-forest text-cream"
                        : "text-forest/50 hover:bg-sand hover:text-forest"
                    }`}
                  >
                    {code}
                  </button>
                </form>
              ))}
            </div>
          </div>

          <h1 className="mt-6 text-2xl font-extrabold">{dict.loginTitle}</h1>
          <p className="mt-1.5 text-sm text-forest/60">{dict.loginSubtitle}</p>

          <LoginForm dict={dict} />

          <p className="mt-6 rounded-xl bg-sand/60 px-4 py-3 text-xs text-forest/60">
            {dict.demoAccount}:{" "}
            <span className="font-semibold text-forest">admin</span> /{" "}
            <span className="font-semibold text-forest">123456</span>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-forest/50">
          <Link href="/nl" className="underline underline-offset-2 hover:text-clay">
            {dict.backToSite}
          </Link>
        </p>
      </div>
    </main>
  );
}
