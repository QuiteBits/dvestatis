import Link from "next/link";
import { redirect } from "next/navigation";
import Brand from "@/app/components/Brand";
import {
  AlertIcon,
  ArrowLeft,
  ArrowRight,
  BarChartIcon,
  GithubIcon,
  ShieldIcon,
  SparklesIcon,
} from "@/app/components/icons";
import { getSession } from "@/lib/session";
import { safeNextPath } from "@/lib/redirect";

export const metadata = {
  title: "Sign in",
  description: "Sign in to DEVSTATIS with GitHub.",
};

const APP_ORIGIN = (
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
).replace(/\/+$/, "");
const CALLBACK_URL = `${APP_ORIGIN}/api/auth/github/callback`;

const ERROR_MESSAGES = {
  access_denied: "GitHub sign-in was cancelled.",
  invalid_state: "Your sign-in link expired. Please try again.",
  oauth_failed:
    "GitHub sign-in could not be completed. Check the GitHub App client ID, client secret, and callback URL, then try again.",
  not_configured:
    "GitHub sign-in is not configured yet. Add your OAuth client ID and secret to continue.",
};

const REASON_MESSAGES = {
  redirect_uri_mismatch: `GitHub rejected the callback URL. Set the GitHub App callback URL to exactly ${CALLBACK_URL}, then try again.`,
  incorrect_client_credentials:
    "GitHub rejected the client credentials. Check GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in .env.local.",
  bad_verification_code:
    "The GitHub sign-in code expired or was already used. Start the sign-in again.",
  token_exchange_failed:
    "GitHub did not return an access token. Check the GitHub App settings and try again.",
  user_fetch_failed:
    "GitHub accepted the sign-in but the profile request failed. Try again in a moment.",
  no_profile:
    "GitHub did not return a profile for this account. Try signing in again.",
  invalid_state:
    "Your sign-in link expired. Make sure cookies are enabled, then try again.",
  not_configured:
    "GitHub sign-in is not configured. Add GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET to .env.local.",
  oauth_failed:
    "GitHub sign-in could not be completed. Check the GitHub App settings and try again.",
};

const benefits = [
  {
    icon: ShieldIcon,
    title: "Public data only",
    description: "We read your public profile and repositories. No write access.",
  },
  {
    icon: BarChartIcon,
    title: "Evidence-based scoring",
    description: "Six categories blended from objective signals and AI review.",
  },
  {
    icon: SparklesIcon,
    title: "Insights you can use",
    description: "Strengths, blind spots, and concrete next steps.",
  },
];

export default async function LoginPage({ searchParams }) {
  const user = await getSession();
  const params = (await searchParams) || {};
  const next = safeNextPath(params.next);

  if (user) {
    redirect(next);
  }

  const error = REASON_MESSAGES[params.reason] || ERROR_MESSAGES[params.error];
  const oauthHref = `/api/auth/github?next=${encodeURIComponent(next)}`;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="ds-container flex h-16 items-center justify-between">
          <Brand />
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft size={15} />
            Back to home
          </Link>
        </div>
      </header>

      <main id="main" className="pb-20 pt-28 sm:pt-32">
        <div className="ds-container">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-lg border border-border-strong bg-surface shadow-panel">
            <div className="grid lg:grid-cols-2">
              <div className="border-b border-border p-7 sm:p-9 lg:border-b-0 lg:border-r">
                <p className="ds-eyebrow">GitHub profile intelligence</p>
                <h1 className="mt-4 text-3xl sm:text-4xl">
                  Your code has a story.
                  <br />
                  <span className="text-primary">See it clearly.</span>
                </h1>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                  Sign in to analyze your public GitHub footprint with explainable
                  scoring and AI-written insights built for developers.
                </p>

                <ul className="mt-8 space-y-5">
                  {benefits.map((benefit) => {
                    const BenefitIcon = benefit.icon;
                    return (
                      <li key={benefit.title} className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-surface-raised text-primary">
                          <BenefitIcon size={17} />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {benefit.title}
                          </p>
                          <p className="mt-0.5 text-sm leading-relaxed text-muted">
                            {benefit.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 rounded-md border border-border bg-surface-raised p-4">
                  <div className="flex items-center justify-between">
                    <span className="ds-label">Sample report</span>
                    <span className="ds-chip !border-primary/30 !text-primary">A</span>
                  </div>
                  <div className="mt-3 flex items-end gap-4">
                    <div className="font-display text-4xl font-semibold leading-none text-primary">
                      92
                      <span className="ml-0.5 text-sm font-normal text-faint">/100</span>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[
                        ["Documentation", 88],
                        ["Repository quality", 94],
                      ].map(([label, score]) => (
                        <div key={label}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted">{label}</span>
                            <span className="text-foreground">{score}</span>
                          </div>
                          <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${score}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-7 sm:p-9 lg:p-10">
                <div className="mx-auto max-w-sm">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-primary">
                    <GithubIcon size={22} />
                  </span>

                  <h2 className="mt-5 text-2xl">Welcome to DEVSTATIS</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Sign in with GitHub to analyze your profile in one click and keep
                    your reports together.
                  </p>

                  {error && (
                    <div
                      role="alert"
                      className="mt-5 flex items-start gap-2.5 rounded-md border border-danger/25 bg-danger/[0.07] p-3 text-sm leading-relaxed text-danger"
                    >
                      <AlertIcon size={15} className="mt-0.5 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <a
                    href={oauthHref}
                    className="ds-btn ds-btn-primary mt-7 w-full py-3"
                  >
                    <GithubIcon size={18} />
                    Continue with GitHub
                    <ArrowRight size={15} />
                  </a>

                  <div className="my-5 flex items-center gap-3">
                    <span className="ds-divider flex-1" />
                    <span className="ds-label">or</span>
                    <span className="ds-divider flex-1" />
                  </div>

                  <Link href="/analyze" className="ds-btn ds-btn-secondary w-full py-3">
                    Analyze a public profile
                  </Link>

                  <p className="mt-6 text-sm leading-relaxed text-muted">
                    By continuing you agree to have your public GitHub profile analyzed.
                    We never request write access to your repositories.
                  </p>

                  <div className="mt-5 flex items-start gap-2.5 rounded-md border border-border bg-surface-raised/60 p-3 text-sm leading-relaxed text-muted">
                    <ShieldIcon size={15} className="mt-0.5 shrink-0 text-primary" />
                    <span>Your session is secured with a signed, http-only cookie.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
