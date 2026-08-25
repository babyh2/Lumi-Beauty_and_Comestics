"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const ARROW = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

type Variant =
  /** Arrow below md, a labelled link from md up. Default. */
  | "responsive"
  /** Arrow below md, nothing above — for pages whose desktop view has a breadcrumb. */
  | "mobile-only"
  /** Bare arrow at every width — for cards that have no room for a labelled link. */
  | "icon";

/**
 * Top-left back affordance. Place it inside a `flex items-center gap-2 md:block`
 * wrapper next to the page heading: below md the arrow sits inline with the
 * title, from md up the labelled link stacks above it.
 */
export default function PageBack({
  href,
  label,
  variant = "responsive",
}: {
  /** Where "up" is. Used as the fallback when there is no history to pop. */
  href: string;
  label: string;
  variant?: Variant;
}) {
  const router = useRouter();

  const goBack = () => {
    // Mirrors the phone's back gesture. A directly opened or shared link has no
    // in-app history, so those land on the parent screen instead of leaving.
    if (window.history.length > 1) router.back();
    else router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={goBack}
        aria-label={label}
        className={`-ml-2 grid h-9 w-9 flex-none place-items-center rounded-full text-[#3B2229] transition-colors hover:bg-[#FBEAEE] hover:text-[#E0356F] ${
          variant === "icon" ? "" : "md:hidden"
        }`}
      >
        {ARROW}
      </button>

      {variant === "responsive" ? (
        <Link
          href={href}
          className="mb-3 hidden items-center gap-1.5 text-sm font-bold text-[#E0356F] hover:text-[#B81C54] md:inline-flex"
        >
          {ARROW}
          {label}
        </Link>
      ) : null}
    </>
  );
}
