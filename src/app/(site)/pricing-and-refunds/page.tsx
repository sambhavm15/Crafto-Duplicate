import type { Metadata } from "next";
import { LegalPage } from "@/components/site/Page";
import { PLANS, PREMIUM_PERKS, SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Pricing, Cancellations and Refunds" };

export default function Pricing() {
  return (
    <LegalPage title="Pricing, Cancellations and Refunds" updated="13 December 2026">
      <h2>Free plan</h2>
      <p>Browsing, personalising, downloading and sharing posters is free. Free posters carry a small &ldquo;Made with {SITE.name}&rdquo; mark.</p>
      <h2>Premium plans</h2>
      <div className="not-prose my-4 grid gap-3 sm:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.id} className="rounded-xl border border-stone-200 p-4">
            <p className="text-sm text-stone-500">{p.label}</p>
            <p className="text-2xl font-bold text-ink">₹{p.price}</p>
            <p className="text-xs text-stone-500">per {p.per}</p>
          </div>
        ))}
      </div>
      <p>Premium includes:</p>
      <ul>
        {PREMIUM_PERKS.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <p>Prices include applicable taxes. In this demo build, checkout doesn&apos;t charge you: it only turns Premium on in your browser.</p>
      <h2>Cancellations</h2>
      <p>You can cancel any time from Profile → Premium. Premium stays active until the end of the period you paid for and won&apos;t renew.</p>
      <h2>Refunds</h2>
      <ul>
        <li>If you were charged twice or charged after cancelling, we refund the extra charge in full.</li>
        <li>Refund requests made within 48 hours of a first purchase are refunded in full.</li>
        <li>Approved refunds go back to the original payment method within 5–7 working days.</li>
      </ul>
      <p>
        To request a refund, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with your registered mobile number and the payment date.
      </p>
    </LegalPage>
  );
}
