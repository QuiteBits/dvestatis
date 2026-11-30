import Navbar from "@/app/components/Navbar";
import AnalyzeClient from "@/app/components/AnalyzeClient";
import { getSession } from "@/lib/session";

export const metadata = {
  title: "Analyze a profile",
  description:
    "Generate an evidence-based DEVSTATIS report for any public GitHub profile.",
};

export default async function AnalyzePage() {
  const user = await getSession();

  return (
    <>
      <Navbar user={user} />
      <main id="main" className="pb-24 pt-28 sm:pt-32">
        <AnalyzeClient user={user} />
      </main>
    </>
  );
}
