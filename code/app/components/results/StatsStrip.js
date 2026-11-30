import { ForkIcon, FolderIcon, StarIcon, UsersIcon } from "../icons";
import { formatNumber } from "@/lib/format";

export default function StatsStrip({ profile, statistics }) {
  const stats = [
    {
      label: "Public repositories",
      value: statistics?.totalRepositories,
      icon: FolderIcon,
    },
    {
      label: "Total stars",
      value: statistics?.totalStars,
      icon: StarIcon,
    },
    {
      label: "Total forks",
      value: statistics?.totalForks,
      icon: ForkIcon,
    },
    {
      label: "Followers",
      value: profile?.followers,
      icon: UsersIcon,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => {
        const StatIcon = stat.icon;
        return (
          <div key={stat.label} className="ds-panel p-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
              <StatIcon size={15} />
            </span>
            <p className="mt-3 font-display text-2xl font-semibold leading-none text-foreground">
              {formatNumber(stat.value)}
            </p>
            <p className="ds-label mt-2">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}
