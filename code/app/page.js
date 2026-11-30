import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import ScoreExplanation from "./components/ScoreExplanation";
import Faq from "./components/Faq";
import FinalCTA from "./components/FinalCTA";
import Disclaimer from "./components/Disclaimer";
import Footer from "./components/Footer";
import { getSession } from "@/lib/session";

const faqs = [
  {
    question: "Do I need to sign in to analyze a profile?",
    answer:
      "No. Any public GitHub username can be analyzed without an account. Signing in lets you save reports and revisit them from your dashboard.",
  },
  {
    question: "Where does the data come from?",
    answer:
      "We read public profile, repository, README, language, and commit metadata from GitHub. Private repositories and write permissions are never requested.",
  },
  {
    question: "Is the score a measure of coding ability?",
    answer:
      "No. It is an estimate of how clearly a public GitHub profile communicates work, based on observable signals. It cannot capture code reviews, pair programming, or professional experience.",
  },
  {
    question: "Why is AI used, and what happens if it is unavailable?",
    answer:
      "AI reviews the same evidence qualitatively and contributes to the weighted score. If the AI service is unavailable, the report falls back to objective signals and says so explicitly.",
  },
];

export default async function Home() {
  const user = await getSession();

  return (
    <>
      <Navbar user={user} />
      <main id="main">
        <Hero />
        <Features />
        <HowItWorks />
        <ScoreExplanation />
        <Faq items={faqs} />
        <FinalCTA />
        <Disclaimer />
      </main>
      <Footer />
    </>
  );
}
