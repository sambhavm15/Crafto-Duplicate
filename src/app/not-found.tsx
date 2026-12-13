import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-6xl">🪁</p>
      <h1 className="mt-4 text-2xl font-bold">This page flew away</h1>
      <p className="mt-2 text-muted">We couldn&apos;t find what you were looking for.</p>
      <Link href="/" className="mt-6 rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white">
        Go home
      </Link>
    </div>
  );
}
