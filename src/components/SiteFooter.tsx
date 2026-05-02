import Link from "next/link";

import { NewsletterForm } from "@/components/NewsletterForm";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/guides", label: "Guides" },
  { href: "/local-businesses", label: "Local Businesses" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-black/35">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <NewsletterForm
          source="footer"
          compact
          description="Get simple updates when new guides, local fixes, and practical Lawton problem-solvers go live."
        />
        <div className="flex flex-col gap-6 rounded-[2rem] border border-[var(--border)] bg-black/20 px-5 py-6 sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="display-title text-2xl text-white">Lawton Tested</p>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                Local problem-solving, practical product guides, and a curated
                place to spotlight Lawton-area small businesses.
              </p>
            </div>
            <nav className="flex flex-wrap gap-4 text-sm text-[var(--muted)]">
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex flex-col gap-3 border-t border-white/8 pt-4 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>As an Amazon Associate, I earn from qualifying purchases.</p>
            <p>Built for Lawton, Oklahoma.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
