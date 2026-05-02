type PageLayoutProps = {
  eyebrow?: string;
  title: string;
  intro: string;
  children: React.ReactNode;
};

export function PageLayout({
  eyebrow,
  title,
  intro,
  children,
}: PageLayoutProps) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <section className="section-shell grain-overlay overflow-hidden rounded-[2.2rem]">
        <div className="relative px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 className="display-title mt-4 max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            {intro}
          </p>
        </div>
      </section>
      {children}
    </div>
  );
}
