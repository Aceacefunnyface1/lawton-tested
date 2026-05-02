import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-4xl flex-col items-start justify-center gap-6 px-4 py-16 sm:px-6 lg:px-8">
      <p className="eyebrow">Not Found</p>
      <h1 className="display-title text-4xl text-white sm:text-5xl">
        That page is not here.
      </h1>
      <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
        Head back to the homepage, browse the latest guides, or check the local
        business listings.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="button-primary inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
        >
          Go Home
        </Link>
        <Link
          href="/guides"
          className="button-secondary inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
        >
          See Latest Guides
        </Link>
      </div>
    </div>
  );
}
