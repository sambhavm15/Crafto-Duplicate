import { SITE } from "@/lib/site";

export const FAQ = [
  { q: "How do I add my photo?", a: "Open the app, go to Profile and tap your picture, or use the Name & Photo tab in the editor. Your photo is resized and stored only in your browser." },
  { q: "Why isn't my photo on posters on another phone?", a: `${SITE.name} keeps your profile on this device only. Add your photo again on the new device.` },
  { q: "How do I share to WhatsApp?", a: "Tap the green WhatsApp button on any poster. On phones that support it, the share sheet opens with the image attached. Elsewhere, the image is downloaded and WhatsApp opens so you can attach it." },
  { q: "Can I change the language?", a: "Yes. Tap the 🌐 language button above the feed, or change languages in your Profile." },
  { q: "What does Premium include?", a: "No watermark, the Gold and Ribbon name frames, all premium templates and custom photo backgrounds. In this demo, checkout doesn't take a real payment." },
  { q: "How do I delete my data?", a: "Go to Profile and choose “Delete all my data from this device”. Clearing your browser's site data does the same thing." },
];

export function Faq() {
  return (
    <div className="divide-y divide-stone-200 rounded-2xl border border-stone-200">
      {FAQ.map((f) => (
        <details key={f.q} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
            {f.q}
            <span className="ml-4 text-brand-600 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 leading-7 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
