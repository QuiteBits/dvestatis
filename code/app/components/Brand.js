import Link from "next/link";

export default function Brand({ className = "", href = "/" }) {
  return (
    <Link
      href={href}
      aria-label="DEVSTATIS home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 transition-colors group-hover:border-primary/50">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="text-primary"
        >
          <rect x="2.5" y="15" width="3.4" height="6.5" rx="1" />
          <rect x="8.3" y="11" width="3.4" height="10.5" rx="1" />
          <rect x="14.1" y="7" width="3.4" height="14.5" rx="1" />
          <rect x="19.9" y="2.5" width="3" height="19" rx="1" opacity="0.55" />
        </svg>
      </span>
      <span className="font-display text-base font-semibold tracking-[0.14em] text-foreground">
        DEVSTATIS
      </span>
    </Link>
  );
}
