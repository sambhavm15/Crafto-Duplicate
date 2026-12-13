import type { Metadata } from "next";
import { PageHero } from "@/components/site/Page";
import { Faq } from "@/components/site/Faq";
import { ContactForm } from "@/components/site/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Support" };

export default function Support() {
  return (
    <>
      <PageHero title="Support" subtitle="Answers to common questions, and a way to reach us if you're stuck." />
      <div className="mx-auto grid max-w-5xl gap-10 px-5 pb-20 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <section>
          <h2 className="mb-4 text-xl font-semibold">Frequently asked questions</h2>
          <Faq />
        </section>
        <section>
          <h2 className="mb-4 text-xl font-semibold">Still need help?</h2>
          <ContactForm />
          <p className="mt-4 text-sm text-muted">
            Or email us at{" "}
            <a className="text-brand-700 underline" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            .
          </p>
        </section>
      </div>
    </>
  );
}
