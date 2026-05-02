import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/guides", label: "Guides" },
  { href: "/local-businesses", label: "Local Businesses" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-black/65 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/images/branding/lawton-tested-logo-3d.png"
            alt="Lawton Tested logo"
            width={50}
            height={50}
            className="h-10 w-10 rounded-full object-cover sm:h-12 sm:w-12"
            priority
          />
          <div>
            <p className="display-title text-xl text-white sm:text-3xl">
              Lawton Tested
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--highlight-soft)]">
              What actually works
            </p>
          </div>
        </Link>
        <nav className="flex flex-wrap gap-2 text-sm font-medium text-[var(--muted)] sm:justify-end">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-transparent px-3 py-2 hover:border-white/10 hover:bg-white/4 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
