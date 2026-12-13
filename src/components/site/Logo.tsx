import { SITE } from "@/lib/site";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fb923c" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#lg)" />
      <rect x="9" y="8" width="22" height="24" rx="4" fill="#fff" opacity="0.95" />
      <circle cx="25" cy="27" r="5.5" fill="#ea580c" stroke="#fff" strokeWidth="2" />
      <rect x="12" y="12" width="14" height="2.6" rx="1.3" fill="#ea580c" />
      <rect x="12" y="17" width="10" height="2.2" rx="1.1" fill="#fdba74" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark />
      <span className="text-xl font-bold tracking-tight">{SITE.name}</span>
    </span>
  );
}
