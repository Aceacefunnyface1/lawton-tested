import type { Business } from "@/data/businesses";

type BusinessCardProps = {
  business: Business;
};

function formatPhoneHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

export function BusinessCard({ business }: BusinessCardProps) {
  return (
    <article className="section-shell grain-overlay overflow-hidden rounded-[2rem]">
      <div className="relative p-6">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="eyebrow">{business.category}</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">
              {business.name}
            </h3>
          </div>
          {business.featured ? (
            <span className="rounded-full border border-[rgba(240,217,168,0.28)] bg-[rgba(183,144,77,0.18)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--highlight-soft)]">
              Featured local business
            </span>
          ) : null}
        </div>

        {business.image ? (
          <div className="mb-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-6 text-center text-sm text-[var(--muted)]">
            Logo: {business.image}
          </div>
        ) : null}

        <p className="text-sm leading-7 text-[var(--muted)]">
          {business.description}
        </p>

        <dl className="mt-5 grid gap-3 text-sm text-[var(--muted)]">
          <div>
            <dt className="eyebrow !text-[0.68rem]">Service Area</dt>
            <dd className="mt-1 text-base text-white">{business.serviceArea}</dd>
          </div>
          {business.phone ? (
            <div>
              <dt className="eyebrow !text-[0.68rem]">Phone</dt>
              <dd className="mt-1 text-base text-white">{business.phone}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={business.website}
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
          >
            Visit Website
          </a>
          {business.phone ? (
            <a
              href={formatPhoneHref(business.phone)}
              className="button-secondary inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
            >
              Call Now
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
