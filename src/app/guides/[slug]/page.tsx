import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageLayout } from "@/components/PageLayout";
import { ProductCard } from "@/components/ProductCard";
import { getGuideBySlug, guides } from "@/data/guides";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return {
      title: "Guide Not Found",
    };
  }

  return {
    title: guide.shortTitle,
    description: guide.metaDescription,
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  return (
    <PageLayout
      eyebrow={guide.categoryLabel}
      title={guide.title}
      intro={guide.intro}
    >
      <AffiliateDisclosure />

      <section className="grid gap-6">
        {guide.products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </section>

      <section className="section-shell rounded-[2rem] p-6 sm:p-8">
        <p className="eyebrow">Keep Exploring</p>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            Looking for another Lawton fix? Browse more guides or check the
            local business section for Lawton-area listings and spotlights.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/guides"
              className="button-primary inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
            >
              See Latest Guides
            </Link>
            <Link
              href="/local-businesses"
              className="button-secondary inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
            >
              View Local Businesses
            </Link>
          </div>
        </div>
      </section>

      <NewsletterForm source={`guide-${guide.slug}`} />
    </PageLayout>
  );
}
