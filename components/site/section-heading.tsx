import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  align = "left",
  className,
  tone = "default",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
  tone?: "default" | "inverse";
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      <p className={cn("eyebrow", tone === "inverse" ? "text-current/65" : "text-muted-foreground")}>{eyebrow}</p>
      <h2 id={id} className="mt-3 text-[2.15rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
        {title}
      </h2>
      {children && (
        <div className={cn("mt-5 text-base leading-relaxed text-pretty sm:text-lg", tone === "inverse" ? "text-current/75" : "text-muted-foreground")}>
          {children}
        </div>
      )}
    </div>
  );
}
