import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldIcon } from "../icons";
import ActivityCard from "./ActivityCard";
import CategoryGrid from "./CategoryGrid";
import InsightSection from "./InsightSection";
import LanguageCard from "./LanguageCard";
import MethodCard from "./MethodCard";
import ProfileHeader from "./ProfileHeader";
import RepositoryList from "./RepositoryList";
import SaveReportButton from "./SaveReportButton";
import ScorePanel from "./ScorePanel";
import StatsStrip from "./StatsStrip";
import ScoreExplanation from "../ScoreExplanation";

export default function Report({ data }) {
  const username = data.profile.username;

  return (
    <div className="ds-container">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/analyze"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft size={14} />
          Analyze another profile
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <span className="ds-chip">
            <ShieldIcon size={12} className="text-primary" />
            Public GitHub data
          </span>
          <SaveReportButton data={data} username={username} />
        </div>
      </div>

      <div className="mt-5 space-y-5">
        <ProfileHeader profile={data.profile} />
        <StatsStrip profile={data.profile} statistics={data.statistics} />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.85fr)_minmax(280px,1fr)]">
          <div className="min-w-0 space-y-5">
            <ScorePanel data={data} />
            <CategoryGrid data={data} />
            <InsightSection
              insights={data.insights}
              aiAvailable={data.aiAvailable !== false}
            />
            <RepositoryList
              username={username}
              repositories={data.repositories}
            />
          </div>

          <aside className="min-w-0 space-y-5">
            <ActivityCard activity={data.activity} />
            <LanguageCard languages={data.statistics?.languages || []} />
            <MethodCard
              scoringMethod={data.scoringMethod}
              coverage={data.coverage}
            />
          </aside>
        </div>
      </div>

      <div className="mt-8">
        <ScoreExplanation score={data.score} />
      </div>

      <div className="ds-panel-raised mt-8 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg">Compare another developer</h2>
          <p className="mt-1 text-sm text-muted">
            Generate a fresh report for any public GitHub profile.
          </p>
        </div>
        <Link href="/analyze" className="ds-btn ds-btn-primary shrink-0">
          Analyze a profile
          <ArrowRight size={14} />
        </Link>
      </div>

      <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-faint">
        DEVSTATIS reports are generated from public GitHub evidence and model review.
        Scores may vary as profiles change and are not an official assessment of
        technical ability.
      </p>
    </div>
  );
}
