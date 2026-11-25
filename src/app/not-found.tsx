import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">404 · Not Found</p>
      <h1 className="mt-3 font-serif text-3xl font-normal tracking-[-0.02em] text-inkPrimary sm:text-4xl">
        This page does not exist.
      </h1>
      <p className="mt-3 text-base text-inkSecondary">
        The route may have moved or is not part of this portfolio. Head back home to explore
        the case studies, engineering lab, or CV.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-inkPrimary px-4 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
