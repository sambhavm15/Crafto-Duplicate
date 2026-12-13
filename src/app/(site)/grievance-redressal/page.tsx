import type { Metadata } from "next";
import { LegalPage } from "@/components/site/Page";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Grievance Redressal" };

export default function Grievance() {
  return (
    <LegalPage title="Grievance Redressal" updated="13 December 2026">
      <p>We want to resolve any concern you have quickly and fairly. This page explains how.</p>
      <h2>Grievance Officer</h2>
      <p>
        Email: <a href={`mailto:${SITE.grievanceEmail}`}>{SITE.grievanceEmail}</a>
        <br />
        Address: {SITE.address}
        <br />
        Hours: {SITE.hours}
      </p>
      <p className="text-sm">
        (Placeholder details for this demo. A real deployment must name a Grievance Officer as required by the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules,
        2021.)
      </p>
      <h2>How to raise a grievance</h2>
      <ul>
        <li>Describe the issue and include screenshots if you can.</li>
        <li>Tell us the mobile number you signed in with, if relevant.</li>
        <li>For content complaints, name the template or describe the poster.</li>
      </ul>
      <h2>Timelines</h2>
      <ul>
        <li>We acknowledge grievances within 24 hours.</li>
        <li>We aim to resolve them within 15 days of receipt.</li>
      </ul>
    </LegalPage>
  );
}
