import Link from "next/link";
import Brand from "./Brand";
import { GithubIcon } from "./icons";

const links = [
  { name: "Overview", href: "/#product" },
  { name: "Features", href: "/#features" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Scoring", href: "/#scoring" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="ds-container py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              GitHub profile analytics and developer intelligence, built on public
              evidence.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="ds-label mb-3">Product</p>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="ds-label mb-3">Explore</p>
            <ul className="space-y-2">
              <li>
                <Link href="/analyze" className="text-sm text-muted transition-colors hover:text-foreground">
                  Analyze a profile
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-sm text-muted transition-colors hover:text-foreground">
                  Your reports
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
                >
                  <GithubIcon size={14} />
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ds-divider my-8" />

        <div className="flex flex-col gap-2 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DEVSTATIS. All rights reserved.</p>
          <p>Scores are estimates based on public GitHub data, not an official assessment.</p>
        </div>
      </div>
    </footer>
  );
}
