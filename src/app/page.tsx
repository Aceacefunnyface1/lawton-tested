import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { GuideCard } from "@/components/GuideCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { guides } from "@/data/guides";
import { starterBusinessCategories } from "@/data/businesses";

export const metadata: Metadata = {
  title: "Lawton Tested",
  description:
    "Lawton problem-solving guides and local business spotlights for dust, heat, bugs, storms, pet problems, and practical everyday fixes.",
};

export default function Home() {
  const featuredGuides = guides.slice(0, 4);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <section className="section-shell grain-overlay grid overflow-hidden rounded-[2.4rem] lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-[520px] px-6 py-10 sm:px-8 lg:px-10 lg:py-14">
          <div className="absolute inset-0">
            <div className="absolute inset-0 sm:hidden">
              <Image
                src="/images/hero/lawton-tested-hero-mobile.png"
                alt="Lawton Tested hero"
                fill
                className="object-cover opacity-30"
                priority
              />
            </div>
            <div className="absolute inset-0 hidden sm:block">
              <Image
                src="/images/hero/lawton-tested-hero-desktop.png"
                alt="Lawton Tested hero"
                fill
                className="object-cover opacity-34"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.15),rgba(5,5,5,0.88))]" />
          </div>
          <div className="relative flex items-center gap-3">
            <Image
              src="/images/branding/lawton-tested-logo-3d.png"
              alt="Lawton Tested logo"
              width={68}
              height={68}
              className="h-14 w-14 rounded-full object-cover sm:h-16 sm:w-16"
              priority
            />
            <p className="eyebrow">Lawton, Oklahoma</p>
          </div>
          <div className="relative">
          <h1 className="display-title mt-4 max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl">
            Lawton Tested
          </h1>
          <p className="mt-4 max-w-2xl text-xl leading-8 text-[var(--highlight-soft)]">
            If it’s a problem in Lawton, here’s what actually works.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
            Dust, heat, bugs, storms, pet problems, and power outages are part
            of life in Oklahoma. Lawton Tested helps you find simple products
            that actually solve those problems.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/guides"
              className="button-primary inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold"
            >
              Shop Local Fixes
            </Link>
            <Link
              href="/guides#latest-guides"
              className="button-secondary inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold"
            >
              See Latest Guides
            </Link>
          </div>
          </div>
        </div>
        <div className="grid-lines relative flex min-h-[320px] flex-col justify-end border-t border-white/8 bg-[linear-gradient(180deg,rgba(225,61,36,0.12),rgba(183,144,77,0.06))] p-6 sm:p-8 lg:min-h-full lg:border-l lg:border-t-0">
          <div className="space-y-4 rounded-[1.8rem] border border-white/10 bg-black/35 p-6 backdrop-blur-sm">
            <p className="eyebrow">Built For Real-Life Lawton Problems</p>
            <ul className="space-y-3 text-sm leading-7 text-[var(--muted)]">
              <li>Allergy flare-ups from dust and pollen</li>
              <li>Yard bugs, fleas, ticks, and storm cleanup</li>
              <li>Heat, cooling problems, and outage prep</li>
              <li>Dog itch relief and practical home fixes</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-shell rounded-[2rem] p-6 sm:p-8">
        <p className="eyebrow">Real Problems. Real Fixes.</p>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div className="rounded-[1.7rem] border border-[var(--border)] bg-black/20 p-5">
            <h2 className="text-xl font-semibold text-white">Start With the Problem</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Every guide starts with a common Lawton issue instead of random
              product hype.
            </p>
          </div>
          <div className="rounded-[1.7rem] border border-[var(--border)] bg-black/20 p-5">
            <h2 className="text-xl font-semibold text-white">Keep It Simple</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Shortlists stay focused on practical first-step products people
              can actually compare fast.
            </p>
          </div>
          <div className="rounded-[1.7rem] border border-[var(--border)] bg-black/20 p-5">
            <h2 className="text-xl font-semibold text-white">Support Local Too</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Product guides and local business spotlights live side by side,
              but stay clearly separated.
            </p>
          </div>
        </div>
      </section>

      <section id="popular-guides" className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Popular Categories</p>
            <h2 className="display-title mt-3 text-4xl text-white">
              Problem-Solving Guides
            </h2>
          </div>
          <Link
            href="/guides"
            className="button-secondary inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
          >
            Browse All Guides
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredGuides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      <NewsletterForm source="homepage-mid" />

      <section className="section-shell rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow">Local Businesses Worth Checking Out</p>
            <h2 className="display-title mt-3 text-4xl text-white">
              Small business spotlight space for Lawton.
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              From plumbers and landscapers to rides, restaurants, and local
              services — this section highlights Lawton-area small businesses
              that deserve attention.
            </p>
            <Link
              href="/local-businesses"
              className="button-primary mt-6 inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
            >
              View Local Businesses
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:w-[360px]">
            {starterBusinessCategories.slice(0, 6).map((category) => (
              <div
                key={category}
                className="rounded-[1.4rem] border border-[var(--border)] bg-black/20 px-4 py-4 text-sm font-medium text-[var(--highlight-soft)]"
              >
                {category}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell rounded-[2rem] p-6 sm:p-8">
        <p className="eyebrow">Why This Site Exists</p>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Product recommendation site
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              A focused place for practical Amazon-ready product guides without
              fake reviews, fake pricing, or fake testing claims.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Local problem-solving guide
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              The editorial angle stays rooted in what people in Lawton
              actually deal with: dust, heat, bugs, storms, pet issues, and
              cleanup.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Local small business promotion hub
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              The directory structure is ready for featured listings, paid ads,
              sponsorships, and curated local deal coverage later on.
            </p>
          </div>
        </div>
      </section>

      <NewsletterForm source="homepage-bottom" compact />
    </div>
  );
}
