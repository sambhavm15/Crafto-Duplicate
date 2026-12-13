import Link from "next/link";
import { HeroCarousel } from "@/components/site/HeroCarousel";
import { LANGUAGES } from "@/lib/languages";
import { TEMPLATES } from "@/lib/templates";
import { SITE } from "@/lib/site";

const FEATURES = [
  { emoji: "🌅", title: "Good Morning Wishes", body: "Fresh good-morning posters every day. Send one to family before your chai gets cold." },
  { emoji: "🪔", title: "Festival Greetings", body: "Diwali, Holi, Navratri, Eid, Pongal, Onam and more: wishes ready before the festival arrives." },
  { emoji: "🚀", title: "Motivational Quotes", body: "Short, punchy lines to keep you and your friends going through the week." },
  { emoji: "🙏", title: "Devotional Posts", body: "Mantras, bhajans and blessings with temple-inspired artwork for every auspicious day." },
  { emoji: "✍️", title: "Create Your Own", body: "Write your own suvichar or wish, pick a background and font, and make it look professional." },
  { emoji: "🤳", title: "Your Name & Photo", body: "Your photo and name sit on every poster automatically, so everyone knows it came from you." },
];

const STEPS = [
  { n: "1", title: "Pick your languages", body: `Choose from ${LANGUAGES.length} Indian languages including Hindi, Marathi, Tamil and Bengali.` },
  { n: "2", title: "Add your name & photo", body: "Upload a photo once. It's kept on your device and added to every poster." },
  { n: "3", title: "Share in one tap", body: "Send straight to WhatsApp, or download the image to post anywhere." },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center overflow-x-clip gap-14 px-5 py-16 sm:px-8 md:grid-cols-[1.1fr_1fr] md:py-24">
        <div className="order-2 text-center md:order-1 md:text-left">
          <span className="inline-block rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-800">
            Free · {LANGUAGES.length} languages · {TEMPLATES.length}+ designs
          </span>
          <h1 className="mt-5 text-4xl leading-tight font-bold tracking-tight sm:text-[44px]">
            Your wishes, with
            <br />
            <span className="text-brand-600">your photo on them</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-[17px] leading-8 text-muted md:mx-0">
            Make personalised Good Morning messages, festival greetings, motivational quotes and daily suvichar with your own name and photo. Share them with the people you love, every day.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link href="/app" className="rounded-xl bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700">
              Start creating, it&apos;s free
            </Link>
            <Link href="/app/festivals" className="rounded-xl border border-stone-300 bg-white px-7 py-3.5 font-semibold text-ink hover:bg-stone-50">
              Festival wishes
            </Link>
          </div>
          <p className="mt-4 text-sm text-stone-500">Works in your browser. Add it to your home screen like an app.</p>
        </div>
        <div className="order-1 md:order-2">
          <HeroCarousel />
        </div>
      </section>

      <section className="bg-stone-50 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-[34px]">Everything you share, in one place</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-[17px] text-muted">From the first wish of the morning to the biggest festival of the year.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-stone-200 bg-white p-7 transition hover:-translate-y-0.5 hover:shadow-lg">
                <span className="text-3xl">{f.emoji}</span>
                <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-[34px]">How it works</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-2xl border border-stone-200 p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-bold text-white">{s.n}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-muted">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-2">
            {LANGUAGES.map((l) => (
              <span key={l.id} className="rounded-full bg-stone-100 px-4 py-2 text-sm font-medium">
                {l.native}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-brand-600 via-brand-500 to-pink-500 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-3xl font-bold tracking-tight sm:text-[34px]">Start sharing today</h2>
          <p className="mx-auto mt-3 max-w-xl text-[17px] text-white/90">Add a personal touch to every message you send. It takes less than a minute to set up.</p>
          <Link href="/app" className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-brand-700 shadow-lg hover:bg-brand-50">
            Open {SITE.name}
          </Link>
        </div>
      </section>
    </>
  );
}
