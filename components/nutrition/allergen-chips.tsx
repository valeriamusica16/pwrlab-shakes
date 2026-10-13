import { AllergenIcon } from "@/components/brand/icons";
import { ALLERGEN_LABELS, type Allergen } from "@/lib/ingredients";
import { cn } from "@/lib/utils";

export function AllergenChips({
  allergens,
  traces = [],
  size = "md",
  className,
}: {
  allergens: Allergen[];
  traces?: Allergen[];
  size?: "md" | "sm";
  className?: string;
}) {
  if (!allergens.length && !traces.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Alérgenos">
      {allergens.map((allergen) => (
        <li
          key={allergen}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full bg-foreground/[0.06] font-medium",
            size === "sm" ? "px-2 py-0.5 text-[0.6875rem]" : "px-2.5 py-1 text-xs",
          )}
        >
          <AllergenIcon allergen={allergen} className={size === "sm" ? "size-3" : "size-3.5"} strokeWidth={1.8} />
          {ALLERGEN_LABELS[allergen]}
        </li>
      ))}
      {traces.map((allergen) => (
        <li
          key={allergen}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border border-dashed border-foreground/25 text-muted-foreground",
            size === "sm" ? "px-2 py-0.5 text-[0.6875rem]" : "px-2.5 py-1 text-xs",
          )}
        >
          <AllergenIcon allergen={allergen} className={size === "sm" ? "size-3" : "size-3.5"} strokeWidth={1.8} />
          trazas de {ALLERGEN_LABELS[allergen]}
        </li>
      ))}
    </ul>
  );
}
