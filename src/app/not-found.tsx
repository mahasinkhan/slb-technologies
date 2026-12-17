import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-6 text-center">
      <Logo height={48} />
      <p className="mt-14 text-[120px] leading-none font-semibold tracking-[-0.05em] text-brand">404</p>
      <h1 className="t-h2 mt-4 text-ink">This page could not be found.</h1>
      <Link href="/" className="btn btn-primary mt-10">Back to home</Link>
    </main>
  );
}
