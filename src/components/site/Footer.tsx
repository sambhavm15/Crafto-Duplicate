import Link from "next/link";
import { SITE } from "@/lib/site";
import { LogoMark } from "./Logo";

const LEGAL = [
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/pricing-and-refunds", label: "Pricing, Cancellations and Refunds" },
  { href: "/copyright-policy", label: "Copyright Policy" },
  { href: "/grievance-redressal", label: "Grievance Redressal" },
];

const COMPANY = [
  { href: "/about-us", label: "About Us" },
  { href: "/support", label: "Support" },
  { href: "/customer-care", label: "Customer Care" },
  { href: "/app", label: "Open the App" },
];

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1.2fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-white">
            <LogoMark />
            <span className="text-xl font-semibold">{SITE.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-stone-400">{SITE.description}</p>
          <p className="mt-3 text-sm text-stone-400">{SITE.address}</p>
        </div>
        <FooterCol title="Legal" links={LEGAL} />
        <FooterCol title="Company" links={COMPANY} />
        <div>
          <h3 className="text-sm font-semibold tracking-wider text-white uppercase">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-stone-400">
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li>{SITE.hours}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-white/10 px-5 py-6 text-center text-xs text-stone-500 sm:px-8">
        © {SITE.name}. A demo project. Not affiliated with any other quote-sharing app.
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-wider text-white uppercase">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-stone-400 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
