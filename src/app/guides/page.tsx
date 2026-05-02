import type { Metadata } from "next";

import { GuideCard } from "@/components/GuideCard";
import { PageLayout } from "@/components/PageLayout";
import { guides } from "@/data/guides";

export const metadata: Metadata = {
  title: "Latest Guides",
  description:
    "Browse Lawton Tested guides for dust, heat, bugs, storms, pet issues, and practical everyday fixes.",
};

export default function GuidesPage() {
  return (
    <PageLayout
      eyebrow="Lawton Problem-Solving Guides"
      title="Latest Guides"
      intro="These guides stay focused on real-life Lawton problems: dust, bugs, heat, storms, cleanup, pet issues, and the simple products people usually start with when they want relief fast."
    >
      <section id="latest-guides" className="grid gap-6 lg:grid-cols-2">
        {guides.map((guide) => (
          <GuideCard key={guide.slug} guide={guide} />
        ))}
      </section>
    </PageLayout>
  );
}
