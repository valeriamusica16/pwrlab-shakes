import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

export function Bolt({ className, filled = false, ...props }: SVGProps<SVGSVGElement> & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 14 20"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.35}
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("inline-block h-[1em] w-auto", className)}
      {...props}
    >
      <path d="M9.4 1 2.3 11.3h4.6L4.8 19l7-10.8H7.3L9.4 1Z" />
    </svg>
  );
}

export function Wordmark({ className, tagline }: { className?: string; tagline?: string }) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="inline-flex items-center whitespace-nowrap" aria-label="pwrlab shakes">
        <span className="font-semibold tracking-[0.07em]" aria-hidden="true">
          pwrlab
        </span>
        <Bolt className="mx-[0.08em] h-[0.95em] -translate-y-[0.06em]" />
        <span className="font-light" aria-hidden="true">
          shakes
        </span>
      </span>
      {tagline && <span className="mt-[0.35em] text-[0.42em] font-medium tracking-[0.02em]">{tagline}</span>}
    </span>
  );
}
