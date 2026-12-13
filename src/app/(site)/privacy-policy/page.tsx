import type { Metadata } from "next";
import { LegalPage } from "@/components/site/Page";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="13 December 2026">
      <h2>The short version</h2>
      <p>
        {SITE.name} runs in your browser. Your name, photo, phone number, languages and saved posts are stored in your browser&apos;s local storage on your device. They are not uploaded to a {SITE.name} server.
      </p>
      <h2>What we store on your device</h2>
      <ul>
        <li>Profile: name, tagline, photo (resized), preferred languages and default frame.</li>
        <li>Sign-in: the mobile number you entered, if you signed in.</li>
        <li>Saved posts, favourites and your Premium status.</li>
      </ul>
      <h2>What leaves your device</h2>
      <ul>
        <li>When you share a poster, the image goes to the app you choose (for example WhatsApp), under that app&apos;s privacy policy.</li>
        <li>Our hosting provider receives standard request logs (IP address, browser type, pages requested) to serve the website.</li>
        <li>Contact form messages open in your own email app and are sent only if you send them.</li>
      </ul>
      <h2>Your choices</h2>
      <p>
        You can edit or delete your profile at any time in the app (Profile → &ldquo;Delete all my data from this device&rdquo;), or by clearing this site&apos;s data in your browser settings.
      </p>
      <h2>Children</h2>
      <p>{SITE.name} is not directed at children under 13.</p>
      <h2>Contact</h2>
      <p>
        For privacy questions, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. For complaints, see our Grievance Redressal page.
      </p>
    </LegalPage>
  );
}
