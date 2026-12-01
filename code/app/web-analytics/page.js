import { cookies } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/app/components/Navbar";
import AdminLogin from "@/app/components/AdminLogin";
import { getSession } from "@/lib/session";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";
import { ChartIcon, ShieldIcon } from "@/app/components/icons";

export const metadata = {
  title: "Web Analytics",
};

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function WebAnalyticsPage() {
  const session = await getSession();
  const cookieStore = await cookies();
  const authorized = verifyAdminToken(cookieStore.get(ADMIN_COOKIE)?.value);

  if (!authorized) {
    return (
      <>
        <Navbar user={session} />
        <AdminLogin />
      </>
    );
  }

  return (
    <>
      <Navbar user={session} />
      <Analytics />

      <main id="main" className="pb-20 pt-28 sm:pt-32">
        <div className="ds-container">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <p className="ds-eyebrow">Admin</p>
              <h1 className="mt-3 text-3xl sm:text-4xl">Web analytics</h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                Vercel Analytics is active on this route. Visit your Vercel
                project dashboard to review traffic and visitor insights.
              </p>
            </div>

            <form action="/api/admin/logout" method="post">
              <button type="submit" className="ds-btn ds-btn-secondary">
                <ShieldIcon size={15} />
                Lock dashboard
              </button>
            </form>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ["Provider", "Vercel Analytics"],
              ["Status", "Collecting data"],
              ["Access", "Passkey protected"],
            ].map(([label, value]) => (
              <div key={label} className="ds-panel p-5">
                <p className="ds-label">{label}</p>
                <p className="mt-2 flex items-center gap-2 text-sm font-medium text-foreground">
                  <ChartIcon size={15} className="text-primary" />
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div className="ds-panel mt-5 flex items-start gap-3 p-5">
            <ShieldIcon size={18} className="mt-0.5 shrink-0 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Analytics script only loads after authentication
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                The tracking script is rendered exclusively inside this
                passkey-protected page. Without the admin passkey, it is never
                added to the response.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
