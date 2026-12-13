"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { actions } from "@/lib/store";
import { isValidIndianMobile } from "@/lib/validate";

export function LoginView() {
  const router = useRouter();
  const next = useSearchParams().get("next") ?? "/app/profile";
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState<string | null>(null);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  function send() {
    if (!isValidIndianMobile(phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setError(null);
    setCode(String(Math.floor(100000 + Math.random() * 900000)));
    setOtp("");
    setWait(30);
  }

  function verify() {
    if (otp !== code) {
      setError("That code doesn't match. Try again.");
      return;
    }
    actions.login(phone);
    router.replace(next.startsWith("/") ? next : "/app/profile");
  }

  return (
    <div className="mx-auto max-w-sm py-6">
      <h1 className="text-2xl font-bold">Sign in</h1>
      <p className="mt-1 text-muted">Use your mobile number. We&apos;ll send a one-time code.</p>
      {code === null ? (
        <form
          className="mt-6"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label className="block text-sm font-medium" htmlFor="phone">
            Mobile number
          </label>
          <div className="mt-1.5 flex overflow-hidden rounded-xl border border-stone-300 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-200">
            <span className="bg-stone-100 px-3.5 py-3 text-stone-600">+91</span>
            <input
              id="phone"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              className="flex-1 px-3.5 py-3 outline-none"
              placeholder="98765 43210"
            />
          </div>
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          <button className="mt-5 w-full rounded-2xl bg-brand-600 py-3.5 font-semibold text-white">Get OTP</button>
        </form>
      ) : (
        <form
          className="mt-6"
          onSubmit={(e) => {
            e.preventDefault();
            verify();
          }}
        >
          <div className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status">
            Demo mode: no SMS is sent. Your code is <strong data-testid="demo-otp" className="tracking-widest">{code}</strong>
          </div>
          <label className="mt-5 block text-sm font-medium" htmlFor="otp">
            Enter the 6-digit code sent to +91 {phone}
          </label>
          <input
            id="otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-3 text-center text-2xl tracking-[0.5em] outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
          />
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          <button disabled={otp.length !== 6} className="mt-5 w-full rounded-2xl bg-brand-600 py-3.5 font-semibold text-white disabled:opacity-40">
            Verify & continue
          </button>
          <div className="mt-4 flex justify-between text-sm">
            <button type="button" onClick={() => setCode(null)} className="text-stone-600">
              Change number
            </button>
            <button type="button" disabled={wait > 0} onClick={send} className="font-medium text-brand-700 disabled:text-stone-400">
              {wait > 0 ? `Resend in ${wait}s` : "Resend code"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
