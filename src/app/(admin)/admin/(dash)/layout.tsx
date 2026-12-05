import { redirect } from "next/navigation";

import AdminSidebar from "@/components/AdminSidebar";
import { getSession } from "@/lib/auth";

import { logoutAction } from "../actions";
import { getAdminDict, getAdminLocale } from "../admin-locale";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const [dict, locale] = await Promise.all([getAdminDict(), getAdminLocale()]);

  return (
    <div className="min-h-screen lg:flex">
      <AdminSidebar
        locale={locale}
        dict={dict}
        username={session.username}
        logout={logoutAction}
      />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
        {children}
      </main>
    </div>
  );
}
