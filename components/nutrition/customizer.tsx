"use client";

import { useId } from "react";
import { Check } from "lucide-react";

import type { OptionGroup, Product } from "@/lib/catalog";
import { formatPriceShort } from "@/lib/format";
import { interactiveGroups, toggleOption, type Config } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

function GroupCounter({ group, selected }: { group: OptionGroup; selected: number }) {
  if (group.kind !== "multi" || group.included === undefined || group.included === 0) return null;
  const extra = Math.max(0, selected - group.included);
  return (
    <span className={cn("tabular", extra > 0 ? "text-olive" : "text-muted-foreground")}>
      {Math.min(selected, group.included)}/{group.included}
      {extra > 0 && ` + ${extra} extra`}
    </span>
  );
}

export function Customizer({
  product,
  config,
  onChange,
  size = "md",
  groups,
  className,
}: {
  product: Product;
  config: Config;
  onChange: (config: Config) => void;
  size?: "md" | "sm";
  groups?: string[];
  className?: string;
}) {
  const baseId = useId();
  const visible = interactiveGroups(product).filter((group) => !groups || groups.includes(group.id));
  if (!visible.length) return null;

  return (
    <div className={cn("space-y-5", className)}>
      {visible.map((group) => {
        const selected = config[group.id] ?? [];
        const name = `${baseId}-${group.id}`;
        return (
          <fieldset key={group.id}>
            <legend className="flex w-full items-baseline justify-between gap-3 text-[0.8125rem]">
              <span className="font-semibold">{group.label}</span>
              <span className="flex items-baseline gap-2 text-xs text-muted-foreground">
                {group.hint && <span>{group.hint}</span>}
                <GroupCounter group={group} selected={selected.length} />
              </span>
            </legend>
            <div className={cn("mt-2.5 flex flex-wrap", size === "sm" ? "gap-1.5" : "gap-2")}>
              {group.options.map((option) => {
                const checked = selected.includes(option.id);
                return (
                  <label key={option.id} className="relative cursor-pointer">
                    <input
                      type={group.kind === "single" ? "radio" : "checkbox"}
                      name={name}
                      value={option.id}
                      checked={checked}
                      onChange={() => onChange(toggleOption(product, config, group.id, option.id))}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        "flex items-center gap-1.5 rounded-full border transition-[background-color,border-color,color] duration-200 select-none peer-focus-visible:ring-3 peer-focus-visible:ring-ring/40",
                        size === "sm" ? "min-h-9 px-3 text-[0.8125rem]" : "min-h-10 px-4 text-sm",
                        checked
                          ? "border-foreground bg-foreground text-background"
                          : "border-foreground/15 bg-card hover:border-foreground/35",
                      )}
                    >
                      {group.kind === "multi" && (
                        <Check className={cn("size-3.5 transition-opacity", checked ? "opacity-100" : "-ml-1 w-0 opacity-0")} />
                      )}
                      <span className="font-medium">{option.label}</span>
                      {option.detail && (
                        <span className={cn("text-xs", checked ? "text-background/65" : "text-muted-foreground")}>
                          {option.detail}
                        </span>
                      )}
                      {option.extraPrice ? (
                        <span className={cn("text-xs tabular", checked ? "text-background/65" : "text-muted-foreground")}>
                          +{formatPriceShort(option.extraPrice)}
                        </span>
                      ) : null}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
