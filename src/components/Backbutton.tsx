"use client";

import { useRouter } from "next/navigation";

type BackButtonProps = {
  /** Safe destination when the browser has no useful in-app history. */
  fallbackHref: string;
  /** Optional label shown beside the arrow. */
  label?: string;
  /** Optional extra Tailwind classes. */
  className?: string;
};

/**
 * Reusable back button for create/edit/detail pages.
 *
 * Usage:
 * <BackButton fallbackHref="/vehicles" />
 * <BackButton fallbackHref="/students" label="Back to Students" />
 */
export default function BackButton({
  fallbackHref,
  label = "Back",
  className = "",
}: BackButtonProps) {
  const router = useRouter();

  function handleBack() {
    // Use browser history only when the previous page is from this app.
    if (typeof window !== "undefined" && window.history.length > 1) {
      const referrer = document.referrer;

      if (referrer) {
        try {
          const previousUrl = new URL(referrer);
          if (previousUrl.origin === window.location.origin) {
            router.back();
            return;
          }
        } catch {
          // Invalid referrer: use the safe fallback below.
        }
      }
    }

    router.push(fallbackHref);
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      className={[
        "inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200",
        "bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm",
        "transition-colors hover:bg-slate-50 focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2",
        "dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200",
        "dark:hover:bg-slate-800 dark:focus-visible:ring-slate-500",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={label}
    >
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m15 18-6-6 6-6" />
        <path d="M20 12H9" />
      </svg>
      <span>{label}</span>
    </button>
  );
}
