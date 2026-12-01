"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertIcon, ShieldIcon } from "./icons";

export default function AdminLogin() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setPending(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const payload = await response.json().catch(() => ({}));

      if (!response.ok || payload.success === false) {
        setError(payload.error || "Incorrect passkey.");
        setPending(false);
        return;
      }

      setToken("");
      router.refresh();
    } catch {
      setError("Could not verify the passkey. Please try again.");
      setPending(false);
    }
  }

  return (
    <main id="main" className="pb-20 pt-28 sm:pt-32">
      <div className="ds-container">
        <div className="mx-auto max-w-md">
          <span className="flex h-11 w-11 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-primary">
            <ShieldIcon size={20} />
          </span>

          <p className="ds-eyebrow mt-6">Restricted area</p>
          <h1 className="mt-2 text-3xl">Admin access</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            This page is private. Enter the admin passkey to view the analytics
            dashboard.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 rounded-md border border-danger/25 bg-danger/[0.07] p-3 text-sm leading-relaxed text-danger"
            >
              <AlertIcon size={15} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7">
            <label htmlFor="admin-token" className="ds-label">
              Admin passkey
            </label>
            <input
              id="admin-token"
              name="token"
              type="password"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              autoComplete="off"
              required
              placeholder="Enter passkey"
              className="mt-2 w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-faint focus:border-primary"
            />

            <button
              type="submit"
              disabled={pending || !token}
              className="ds-btn ds-btn-primary mt-4 w-full py-3 disabled:opacity-60"
            >
              {pending ? "Verifying…" : "Unlock analytics"}
            </button>
          </form>

          <p className="mt-5 text-xs leading-relaxed text-faint">
            Access is granted with a signed, http-only cookie that expires after
            24 hours.
          </p>
        </div>
      </div>
    </main>
  );
}
