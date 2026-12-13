import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/site/Page";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Customer Care" };

const CHANNELS = [
  { title: "Email", body: SITE.email, href: `mailto:${SITE.email}`, note: "We reply within 2 working days." },
  { title: "Help centre", body: "Answers to common questions", href: "/support", note: "Fastest for most issues." },
  { title: "Grievances", body: SITE.grievanceEmail, href: "/grievance-redressal", note: "For complaints and escalations." },
];

export default function CustomerCare() {
  return (
    <>
      <PageHero title="Customer Care" subtitle={`We're here to help, ${SITE.hours}.`} />
      <div className="mx-auto max-w-4xl px-5 pb-20 sm:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {CHANNELS.map((c) => (
            <Link key={c.title} href={c.href} className="rounded-2xl border border-stone-200 p-6 hover:border-brand-300 hover:shadow-md">
              <h2 className="font-semibold">{c.title}</h2>
              <p className="mt-1 break-words text-brand-700">{c.body}</p>
              <p className="mt-2 text-sm text-muted">{c.note}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 rounded-2xl bg-stone-50 p-6">
          <h2 className="font-semibold">Before you write to us</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
            <li>Include the name of the poster or a screenshot if something looks wrong.</li>
            <li>For Premium questions, mention the plan you chose.</li>
            <li>We will never ask for your OTP, UPI PIN or card details.</li>
          </ul>
        </div>
      </div>
    </>
  );
}
