import type { GuideProduct } from "@/data/guides";

type ProductCardProps = {
  product: GuideProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="section-shell grain-overlay overflow-hidden rounded-[2rem]">
      <div className="relative p-6 sm:p-7">
        <p className="eyebrow">Product Pick</p>
        <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
          {product.name}
        </h2>

        <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--muted)]">
          {product.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent-strong)]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 rounded-[1.5rem] border border-[var(--border)] bg-black/20 px-4 py-4 text-sm leading-7 text-[var(--foreground)]">
          {product.whyItWorks}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={product.amazonUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="button-primary inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
          >
            Check Price on Amazon
          </a>
          <span className="text-xs uppercase tracking-[0.22em] text-[var(--highlight-soft)]">
            Placeholder tag: {product.affiliatePlaceholder}
          </span>
        </div>
      </div>
    </article>
  );
}
