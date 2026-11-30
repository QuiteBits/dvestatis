import Image from "next/image";
import {
  BuildingIcon,
  CalendarIcon,
  ExternalLinkIcon,
  GithubIcon,
  LinkIcon,
  MapPinIcon,
} from "../icons";
import { formatDate, formatNumber } from "@/lib/format";
import CopyButton from "./CopyButton";

export default function ProfileHeader({ profile }) {
  if (!profile) return null;

  const displayName = profile.name || `@${profile.username}`;
  const blog = profile.blog
    ? /^https?:\/\//i.test(profile.blog)
      ? profile.blog
      : `https://${profile.blog}`
    : null;
  const blogLabel = profile.blog?.replace(/^https?:\/\//i, "");

  return (
    <section className="ds-panel p-5 sm:p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4 sm:gap-5">
          <div className="relative shrink-0">
            {profile.avatar ? (
              <Image
                src={profile.avatar}
                alt={`${displayName} avatar`}
                width={80}
                height={80}
                priority
                className="h-20 w-20 rounded-lg border border-border object-cover sm:h-[88px] sm:w-[88px]"
              />
            ) : (
              <span className="flex h-20 w-20 items-center justify-center rounded-lg border border-border bg-primary/10 font-display text-2xl font-semibold uppercase text-primary sm:h-[88px] sm:w-[88px]">
                {profile.username?.slice(0, 1)}
              </span>
            )}
            <span className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-surface bg-primary text-primary-foreground">
              <GithubIcon size={12} />
            </span>
          </div>

          <div className="min-w-0">
            <p className="ds-eyebrow">Developer report</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
              <h1 className="text-2xl sm:text-3xl">{displayName}</h1>
              <a
                href={profile.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-primary"
              >
                @{profile.username}
                <ExternalLinkIcon size={11} />
              </a>
            </div>

            {profile.bio && (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {profile.bio}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-faint">
              {profile.company && (
                <span className="flex items-center gap-1.5">
                  <BuildingIcon size={13} />
                  {profile.company}
                </span>
              )}
              {profile.location && (
                <span className="flex items-center gap-1.5">
                  <MapPinIcon size={13} />
                  {profile.location}
                </span>
              )}
              {blog && (
                <a
                  href={blog}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 transition-colors hover:text-primary"
                >
                  <LinkIcon size={13} />
                  {blogLabel}
                </a>
              )}
              <span className="flex items-center gap-1.5">
                <CalendarIcon size={13} />
                Joined {formatDate(profile.createdAt)}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span>
                <strong className="font-semibold text-foreground">
                  {formatNumber(profile.followers)}
                </strong>{" "}
                followers
              </span>
              <span>
                <strong className="font-semibold text-foreground">
                  {formatNumber(profile.following)}
                </strong>{" "}
                following
              </span>
              <span>
                <strong className="font-semibold text-foreground">
                  {formatNumber(profile.publicRepos)}
                </strong>{" "}
                public repos
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <CopyButton />
          <a
            href={profile.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="ds-btn ds-btn-primary"
          >
            View on GitHub
            <ExternalLinkIcon size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
