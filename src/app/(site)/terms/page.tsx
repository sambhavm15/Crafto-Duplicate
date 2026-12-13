import type { Metadata } from "next";
import { LegalPage } from "@/components/site/Page";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" updated="13 December 2026">
      <h2>1. Using {SITE.name}</h2>
      <p>
        {SITE.name} lets you make posters with quotes, greetings, your name and your photo, and share them. By using the service you agree to these terms. If you don&apos;t agree, please don&apos;t use it.
      </p>
      <h2>2. Your content</h2>
      <p>You keep ownership of the photos and text you add. You confirm you have the right to use them, and that they don&apos;t:</p>
      <ul>
        <li>infringe anyone&apos;s copyright, trademark or privacy;</li>
        <li>impersonate another person, brand or public figure;</li>
        <li>contain hateful, obscene, defamatory or unlawful material, or misinformation.</li>
      </ul>
      <h2>3. Our templates</h2>
      <p>
        The designs, artwork and original text in {SITE.name} are licensed to you for personal, non-commercial sharing. Public-domain sayings remain in the public domain. You may not resell our templates
        or offer them as part of another product.
      </p>
      <h2>4. Premium</h2>
      <p>Premium plans unlock extra features for the period you choose. Prices, cancellation and refunds are described in our Pricing, Cancellations and Refunds policy.</p>
      <h2>5. Availability</h2>
      <p>We work to keep the service running but can&apos;t promise it will always be available or error-free. We may change or discontinue features.</p>
      <h2>6. Liability</h2>
      <p>To the extent the law allows, {SITE.name} is provided &ldquo;as is&rdquo; and we aren&apos;t liable for indirect or consequential losses from using it.</p>
      <h2>7. Governing law</h2>
      <p>These terms are governed by the laws of India. Courts in Bengaluru, Karnataka have jurisdiction.</p>
      <h2>8. Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}
