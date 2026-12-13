"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

/** Opens the user's mail app with the message filled in. No data is sent to a server. */
export function ContactForm() {
  const [topic, setTopic] = useState("Help with the app");
  const [message, setMessage] = useState("");
  return (
    <form
      className="space-y-3 rounded-2xl border border-stone-200 p-5"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`[${SITE.name}] ${topic}`)}&body=${encodeURIComponent(message)}`;
      }}
    >
      <label className="block text-sm font-medium">
        Topic
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5">
          <option>Help with the app</option>
          <option>Premium & billing</option>
          <option>Report a problem with a poster</option>
          <option>Copyright concern</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5" />
      </label>
      <button className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white">Write email</button>
    </form>
  );
}
