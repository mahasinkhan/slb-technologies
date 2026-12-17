import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="bg-grid flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Logo height={52} />
      <p className="mt-10 font-mono text-sm text-brand-700">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.03em]">This page could not be found.</h1>
      <Link href="/" className="mt-8 inline-flex h-11 items-center btn-mint rounded-full px-5 text-sm font-medium">Back to home</Link>
    </main>
  );
}
