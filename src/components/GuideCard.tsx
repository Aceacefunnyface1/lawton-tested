import Link from "next/link";

import type { Guide } from "@/data/guides";

type GuideCardProps = {
  guide: Guide;
};

export function GuideCard({ guide }: GuideCardProps) {
  return (
    <article className="section-shell grain-overlay rounded-[2rem] p-6">
      <p className="eyebrow">{guide.categoryLabel}</p>
      <h3 className="mt-3 text-2xl font-semibold text-white">{guide.title}</h3>
      <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
        {guide.cardSummary}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {guide.problems.map((problem) => (
          <span
            key={problem}
            className="pill rounded-full px-3 py-1 text-xs font-medium text-[var(--highlight-soft)]"
          >
            {problem}
          </span>
        ))}
      </div>
      <Link
        href={`/guides/${guide.slug}`}
        className="button-primary mt-6 inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
      >
        Read Guide
      </Link>
    </article>
  );
}
