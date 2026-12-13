export function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto max-w-4xl px-5 pt-16 pb-10 sm:px-8">
        <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-3 text-[17px] text-muted">{subtitle}</p>}
      </div>
    </section>
  );
}

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} subtitle={`Last updated ${updated}`} />
      <article className="prose-legal mx-auto max-w-4xl px-5 pb-20 sm:px-8">
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
          This is template text for a demo project. Have it reviewed by a lawyer before using it for a real product.
        </p>
        {children}
      </article>
    </>
  );
}
