"use client";

import { useState } from "react";

type NewsletterFormProps = {
  source: string;
  compact?: boolean;
  title?: string;
  description?: string;
};

type FormStatus = "idle" | "loading" | "success" | "error";

export function NewsletterForm({
  source,
  compact = false,
  title = "Stay Ahead of What’s Hitting Lawton",
  description = "Get simple updates when new problems hit — and what actually works to fix them.",
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, source }),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Something went wrong.");
      }

      setStatus("success");
      setMessage(result.message ?? "You’re on the list.");
      setEmail("");
    } catch (error) {
      const fallback =
        error instanceof Error ? error.message : "Unable to save your signup.";
      setStatus("error");
      setMessage(fallback);
    }
  }

  return (
    <section className="section-shell grain-overlay overflow-hidden rounded-[2rem]">
      <div
        className={`relative ${
          compact ? "space-y-5 p-5" : "grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr]"
        }`}
      >
        <div>
          <p className="eyebrow">Newsletter</p>
          <h2 className="display-title mt-3 text-3xl text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)]">
            {description}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 self-end rounded-[1.5rem] border border-[var(--border)] bg-black/20 p-4"
        >
          <label htmlFor={`newsletter-email-${source}`} className="sr-only">
            Email address
          </label>
          <input
            id={`newsletter-email-${source}`}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            autoComplete="email"
            required
            className="min-h-12 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-sm text-white outline-none placeholder:text-[var(--muted)] focus:border-[var(--highlight)]"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="button-primary min-h-12 rounded-full px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading" ? "Saving..." : "Get Updates"}
          </button>
          <p className="min-h-5 text-sm text-[var(--highlight-soft)]" aria-live="polite">
            {message}
          </p>
        </form>
      </div>
    </section>
  );
}
