import type { Metadata } from "next";
import Link from "next/link";

import { BusinessCard } from "@/components/BusinessCard";
import { PageLayout } from "@/components/PageLayout";
import { businesses, starterBusinessCategories } from "@/data/businesses";

export const metadata: Metadata = {
  title: "Local Lawton Small Businesses",
  description:
    "Support local businesses around Lawton with curated listings for services, shops, restaurants, and small business spotlights.",
};

export default function LocalBusinessesPage() {
  const featuredBusinesses = businesses.filter((business) => business.featured);

  return (
    <PageLayout
      eyebrow="Lawton-Area Listings"
      title="Local Lawton Small Businesses"
      intro="Support local businesses around Lawton. These are local services, shops, and people worth checking out."
    >
      <section className="section-shell rounded-[2rem] p-6 sm:p-8">
        <p className="eyebrow">How This Section Works</p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">
          Local business listings are kept separate from Amazon affiliate
          product guides. Use this section for Lawton-area listings, small
          business spotlights, and featured local business placements.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {featuredBusinesses.map((business) => (
          <BusinessCard key={business.name} business={business} />
        ))}

        {businesses
          .filter((business) => !business.featured)
          .map((business) => (
            <BusinessCard key={business.name} business={business} />
          ))}
      </section>

      {businesses.length === 0 ? (
        <section className="section-shell rounded-[2rem] p-6 sm:p-8">
          <p className="eyebrow">Ready for Listings</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">
            Your directory structure is live.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">
            Add vetted businesses manually in <code>src/data/businesses.ts</code>{" "}
            so you can control quality before opening up featured listings,
            paid placements, sponsorships, or a public submission flow.
          </p>
        </section>
      ) : null}

      <section className="section-shell rounded-[2rem] p-6 sm:p-8">
        <p className="eyebrow">Starter Categories</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {starterBusinessCategories.map((category) => (
            <span
              key={category}
              className="pill rounded-full px-4 py-2 text-sm text-[var(--highlight-soft)]"
            >
              {category}
            </span>
          ))}
        </div>
      </section>

      <section className="section-shell rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">More Problem-Solving</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              Need product guides too?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-8 text-[var(--muted)]">
              Lawton Tested is built to be both a product recommendation site
              and a local small business promotion hub.
            </p>
          </div>
          <Link
            href="/guides"
            className="button-primary inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
          >
            See Latest Guides
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
