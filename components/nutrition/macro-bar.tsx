import type { Nutrients } from "@/lib/ingredients";
import { energySplit } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const SEGMENTS = [
  { key: "protein", label: "proteína", className: "bg-macro-protein" },
  { key: "carbs", label: "carbohidratos", className: "bg-macro-carbs" },
  { key: "fat", label: "grasa", className: "bg-macro-fat" },
] as const;

export function MacroBar({
  nutrients,
  showLegend = false,
  className,
}: {
  nutrients: Nutrients;
  showLegend?: boolean;
  className?: string;
}) {
  const split = energySplit(nutrients);
  const summary = SEGMENTS.map((segment) => `${segment.label} ${Math.round(split[segment.key] * 100)} %`).join(", ");
  return (
    <div className={className}>
      <div className="flex h-1.5 w-full gap-0.5 overflow-hidden rounded-full" role="img" aria-label={`Energía por macro: ${summary}`}>
        {SEGMENTS.map((segment) => (
          <span
            key={segment.key}
            className={cn("h-full transition-[width] duration-500 ease-out first:rounded-l-full last:rounded-r-full", segment.className)}
            style={{ width: `${split[segment.key] * 100}%` }}
          />
        ))}
      </div>
      {showLegend && (
        <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {SEGMENTS.map((segment) => (
            <li key={segment.key} className="flex items-center gap-1.5">
              <span className={cn("size-2 rounded-full", segment.className)} aria-hidden="true" />
              {segment.label}
              <span className="font-medium text-foreground tabular">{Math.round(split[segment.key] * 100)}&nbsp;%</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
