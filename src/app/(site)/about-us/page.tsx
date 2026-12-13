import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/site/Page";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "About Us" };

const VALUES = [
  { title: "Made for Bharat", body: "Ten Indian languages, regional festivals, and designs that feel familiar in every home." },
  { title: "Private by design", body: "Your photo and name stay in your browser. There's no account server storing them." },
  { title: "Simple for everyone", body: "Big buttons, one-tap WhatsApp sharing, no design skills needed." },
];

export default function About() {
  return (
    <>
      <PageHero title={`About ${SITE.name}`} subtitle="Helping people stay close through the little messages they send every day." />
      <div className="mx-auto max-w-4xl px-5 pb-20 sm:px-8">
        <div className="space-y-5 text-[17px] leading-8 text-muted">
          <p>
            In millions of Indian families, the day starts with a &ldquo;Good Morning&rdquo; on the family WhatsApp group. Festivals bring a flood of greetings, and a well-chosen suvichar can brighten
            someone&apos;s whole day. {SITE.name} makes those messages personal: every poster carries your name and photo, so your loved ones know it came from you.
          </p>
          <p>
            Pick a design in your language, add your photo once, and share in a single tap. Or write your own words and turn them into a beautiful poster in seconds.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border border-stone-200 p-6">
              <h2 className="font-semibold">{v.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{v.body}</p>
            </div>
          ))}
        </div>
        <Link href="/app" className="mt-12 inline-block rounded-xl bg-brand-600 px-7 py-3.5 font-semibold text-white">
          Try {SITE.name}
        </Link>
      </div>
    </>
  );
}
