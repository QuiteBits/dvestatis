import Navbar from "@/app/components/Navbar";
import { getSession } from "@/lib/session";

export default async function ResultsLayout({ children }) {
  const user = await getSession();

  return (
    <>
      <Navbar user={user} />
      <main id="main" className="pb-24 pt-28 sm:pt-32">
        {children}
      </main>
    </>
  );
}
