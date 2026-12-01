"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import Brand from "./Brand";
import {
  ArrowRight,
  ChartIcon,
  ChevronDown,
  ExternalLinkIcon,
  GithubIcon,
  LogOutIcon,
} from "./icons";

const links = [
  { name: "Overview", href: "/#product" },
  { name: "Features", href: "/#features" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Scoring", href: "/#scoring" },
  { name: "Admin", href: "/web-analytics" },
];

function Avatar({ user, size = 28 }) {
  if (user?.avatar) {
    return (
      <Image
        src={user.avatar}
        alt=""
        width={size}
        height={size}
        className="rounded-full border border-border object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      className="flex items-center justify-center rounded-full bg-primary/15 text-xs font-semibold uppercase text-primary"
      style={{ width: size, height: size }}
    >
      {user?.login?.slice(0, 1) || "?"}
    </span>
  );
}

export default function Navbar({ user = null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setAccountOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="ds-container flex h-16 items-center justify-between gap-6">
        <Brand />

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-md p-2 text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <GithubIcon size={18} />
          </a>

          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountOpen((open) => !open)}
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-lg border border-border bg-surface px-2 py-1.5 transition-colors hover:border-border-strong hover:bg-surface-hover"
              >
                <Avatar user={user} />
                <span className="max-w-[110px] truncate text-sm text-foreground">
                  @{user.login}
                </span>
                <ChevronDown
                  size={13}
                  className={`text-faint transition-transform ${accountOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {accountOpen && (
                  <>
                    <button
                      type="button"
                      aria-hidden="true"
                      tabIndex={-1}
                      onClick={() => setAccountOpen(false)}
                      className="fixed inset-0 z-40 cursor-default"
                    />
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="ds-panel-raised absolute right-0 z-50 mt-2 w-60 p-1.5 shadow-panel"
                    >
                      <div className="flex items-center gap-2.5 border-b border-border px-2.5 py-3">
                        <Avatar user={user} size={34} />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">
                            {user.name || `@${user.login}`}
                          </p>
                          <p className="truncate text-xs text-faint">@{user.login}</p>
                        </div>
                      </div>

                      <div className="py-1">
                        {[
                          { href: "/dashboard", label: "Dashboard", icon: ChartIcon },
                          {
                            href: `/results/${user.login}`,
                            label: "My report",
                            icon: ChartIcon,
                          },
                          {
                            href: "/analyze",
                            label: "Analyze a profile",
                            icon: ArrowRight,
                          },
                        ].map((item) => (
                          <Link
                            key={item.href + item.label}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setAccountOpen(false)}
                            className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
                          >
                            <item.icon size={15} />
                            {item.label}
                          </Link>
                        ))}
                        <a
                          href={user.url}
                          target="_blank"
                          rel="noreferrer"
                          role="menuitem"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
                        >
                          <ExternalLinkIcon size={15} />
                          GitHub profile
                        </a>
                      </div>

                      <div className="ds-divider" />

                      <form action="/api/auth/logout" method="post">
                        <button
                          type="submit"
                          role="menuitem"
                          className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm text-danger transition-colors hover:bg-danger/10"
                        >
                          <LogOutIcon size={15} />
                          Sign out
                        </button>
                      </form>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link href="/login?next=/analyze" className="px-2 text-sm text-muted transition-colors hover:text-foreground">
                Sign in
              </Link>
              <Link href="/analyze" className="ds-btn ds-btn-primary">
                Get started
                <ArrowRight size={15} />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="rounded-md p-2 text-foreground transition-colors hover:bg-surface-hover md:hidden"
        >
          <span className="flex h-4 w-5 flex-col justify-center gap-[5px]">
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="h-0.5 w-5 rounded-full bg-current"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="h-0.5 w-5 rounded-full bg-current"
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <nav aria-label="Mobile navigation" className="ds-container flex flex-col pb-5 pt-2">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border py-3 text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.name}
                </Link>
              ))}

              {user ? (
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-3">
                    <Avatar user={user} size={36} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {user.name || `@${user.login}`}
                      </p>
                      <p className="truncate text-xs text-faint">@{user.login}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="ds-btn ds-btn-secondary"
                    >
                      <ChartIcon size={15} />
                      Dashboard
                    </Link>
                    <form action="/api/auth/logout" method="post">
                      <button type="submit" className="ds-btn ds-btn-secondary w-full">
                        <LogOutIcon size={15} />
                        Sign out
                      </button>
                    </form>
                  </div>
                  <Link
                    href="/analyze"
                    onClick={() => setMenuOpen(false)}
                    className="ds-btn ds-btn-primary w-full"
                  >
                    Analyze a profile
                    <ArrowRight size={15} />
                  </Link>
                </div>
              ) : (
                <div className="mt-4 space-y-2">
                  <Link
                    href="/login?next=/analyze"
                    onClick={() => setMenuOpen(false)}
                    className="ds-btn ds-btn-secondary w-full"
                  >
                    <GithubIcon size={16} />
                    Sign in with GitHub
                  </Link>
                  <Link
                    href="/analyze"
                    onClick={() => setMenuOpen(false)}
                    className="ds-btn ds-btn-primary w-full"
                  >
                    Get started
                    <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
