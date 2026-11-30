import Navbar from "@/app/components/Navbar";
import DashboardReports from "@/app/components/DashboardReports";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "@/app/components/icons";

export const metadata = {
  title: "Your reports",
  description: "Revisit the GitHub analysis reports you have saved.",
};

export default async function Dashboard() {
  const session = await getSession();

  if (!session?.id) {
    redirect("/login?next=/dashboard");
  }

  return (
    <>
      <Navbar user={session} />
      <main id="main" className="pb-24 pt-28 sm:pt-32">
        <div className="ds-container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="ds-eyebrow">Your workspace</p>
              <h1 className="mt-3 text-3xl sm:text-4xl">Analysis history</h1>
              <p className="mt-2 text-base text-muted">
                Reports you have saved, newest first.
              </p>
            </div>
            <Link href="/analyze" className="ds-btn ds-btn-primary shrink-0">
              New analysis
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="ds-divider my-8" />

          <DashboardReports />
        </div>
      </main>
    </>
  );
}
