import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SITE } from "@/lib/site";

export function TopBanner() {
  return (
    <div className="bg-olive text-olive-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-3 px-4 py-2 text-center text-xs sm:text-[0.8125rem]">
        <p className="truncate">
          <span className="font-semibold">muestra de propuesta</span>
          <span className="hidden sm:inline"> · sección nutricional interactiva para pwr shakes</span>
          <span className="text-olive-foreground/70"> · por {SITE.author.toLowerCase()}</span>
        </p>
        <Link
          href="/#propuesta"
          className="hidden shrink-0 items-center gap-1 font-medium underline-offset-4 hover:underline sm:inline-flex"
        >
          ver la propuesta
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
