"use client";

import { useAnimatedNumber } from "@/hooks/use-animated-number";
import { getIntention, type Product } from "@/lib/catalog";
import { formatLabelGrams, formatWhole, joinList } from "@/lib/format";
import { ALLERGEN_LABELS, type NutrientKey } from "@/lib/ingredients";
import {
  allergensFor,
  defaultConfig,
  ingredientRows,
  nutritionFor,
  tracesFor,
  type Config,
  type NutritionSource,
} from "@/lib/nutrition";
import { cn } from "@/lib/utils";

function shortName(name: string) {
  return name.replace("mantequilla de", "mtq. de").replace("proteína ", "");
}

export function labelLine(product: Product, config: Config) {
  const rows = ingredientRows(product, config);
  const proteins = rows.filter((row) => row.kind === "proteina").map((row) => shortName(row.name));
  const others = rows.filter((row) => row.kind !== "proteina").map((row) => shortName(row.name));
  return { protein: `proteína ${proteins.join(" + ")}`, rest: others.join(" · ") };
}

export const SOURCE_COPY: Record<NutritionSource, { label: string; detail: string }> = {
  oficial: { label: "dato oficial pwr", detail: "publicado por pwr shakes" },
  ajustado: { label: "oficial + tus cambios", detail: "ajuste estimado sobre la etiqueta oficial" },
  estimado: { label: "estimado", detail: "calculado con fichas de ingredientes, por validar" },
};

export function SourceDot({ source, className }: { source: NutritionSource; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block size-2 shrink-0 rounded-full",
        source === "oficial" && "bg-olive",
        source === "ajustado" && "bg-mustard",
        source === "estimado" && "border border-current bg-transparent",
        className,
      )}
      aria-hidden="true"
    />
  );
}

function Value({ value, whole }: { value: number; whole?: boolean }) {
  const animated = useAnimatedNumber(value);
  return <>{whole ? formatWhole(animated) : formatLabelGrams(animated)}</>;
}

function Delta({ value, unit }: { value: number; unit: string }) {
  const rounded = Math.round(value * 10) / 10;
  if (Math.abs(rounded) < 0.1) return null;
  return (
    <span
      className={cn(
        "rounded-full px-1.5 py-0.5 text-[0.625rem] font-semibold tabular leading-none",
        rounded > 0 ? "bg-olive/10 text-olive" : "bg-[#111]/[0.06] text-[#111]/70",
      )}
    >
      {rounded > 0 ? "+" : "−"}
      {unit === "kcal" ? Math.round(Math.abs(rounded)) : formatLabelGrams(Math.abs(rounded))}
    </span>
  );
}

type Row = { key: NutrientKey; label: string; unit: string; whole?: boolean };

const MAIN_ROWS: Row[] = [
  { key: "protein", label: "proteína", unit: "g" },
  { key: "carbs", label: "carbohidratos", unit: "g" },
  { key: "fat", label: "grasa", unit: "g" },
  { key: "kcal", label: "energía", unit: "kcal", whole: true },
];

const EXTRA_ROWS: Row[] = [
  { key: "fiber", label: "fibra", unit: "g" },
  { key: "sugars", label: "azúcares totales", unit: "g" },
  { key: "sodium", label: "sodio", unit: "mg", whole: true },
  { key: "caffeine", label: "cafeína", unit: "mg", whole: true },
];

export function PwrLabel({
  product,
  config,
  size = "md",
  extended = false,
  showDeltas = true,
  hideHeader = false,
  className,
}: {
  product: Product;
  config?: Config;
  size?: "md" | "sm";
  extended?: boolean;
  showDeltas?: boolean;
  hideHeader?: boolean;
  className?: string;
}) {
  const current = config ?? defaultConfig(product);
  const { nutrients, source } = nutritionFor(product, current);
  const reference = nutritionFor(product, defaultConfig(product)).nutrients;
  const intention = getIntention(product.intention);
  const allergens = allergensFor(product, current);
  const traces = tracesFor(product, current);
  const line = labelLine(product, current);
  const small = size === "sm";
  const extraRows = EXTRA_ROWS.filter((row) => row.key !== "caffeine" || nutrients.caffeine > 0);

  return (
    <div
      className={cn(
        "relative bg-white text-[#111] shadow-[0_30px_60px_-30px_rgb(27_25_21/0.45)]",
        small ? "px-4 pt-4 pb-4" : "px-5 pt-5 pb-5 sm:px-6",
        className,
      )}
    >
      {!hideHeader && (
        <>
          <p className={cn("text-center tracking-[0.12em]", small ? "text-[0.625rem]" : "text-[0.6875rem]")}>
            {intention.label}
          </p>
          <p
            className={cn(
              "mt-1 text-center font-display leading-[0.88] break-words",
              small ? "text-[2.35rem]" : "text-[3.1rem] sm:text-[3.5rem]",
            )}
          >
            {product.name}
          </p>
          <p className={cn("mt-2 text-center tracking-[0.03em]", small ? "text-[0.6875rem]" : "text-[0.75rem]")}>
            {product.tagline}
          </p>
          <div className="mt-3 border-t border-[#111]" />
        </>
      )}
      <p
        className={cn(
          "mx-auto max-w-[19rem] text-center leading-snug text-[#111]/85",
          !hideHeader && "mt-2",
          small ? "text-[0.6875rem]" : "text-[0.75rem]",
        )}
      >
        {line.protein}
        {line.rest && <> | {line.rest}</>}
      </p>
      <div className="label-rule mt-3" />
      <p className={cn("mt-2.5 font-semibold tracking-[-0.01em]", small ? "text-base" : "text-[1.2rem]")}>
        nutrition facts
      </p>
      <dl className={cn(small ? "text-[0.8125rem]" : "text-[0.9375rem]")}>
        {MAIN_ROWS.map((row, index) => (
          <div
            key={row.key}
            className={cn(
              "flex items-center justify-between gap-3 border-t border-[#111]",
              small ? "py-1.5" : "py-2",
              index === 0 && "mt-2",
            )}
          >
            <dt className={cn(row.key === "protein" && "font-semibold")}>{row.label}</dt>
            <dd className="flex items-center gap-2 tabular">
              {showDeltas && <Delta value={nutrients[row.key] - reference[row.key]} unit={row.unit} />}
              <span className={cn(row.key === "protein" && "font-semibold")}>
                <Value value={nutrients[row.key]} whole={row.whole} /> {row.unit}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="label-rule" />
      {extended && (
        <dl className={cn("mt-1", small ? "text-[0.75rem]" : "text-[0.8125rem]")}>
          {extraRows.map((row) => (
            <div key={row.key} className="flex items-center justify-between gap-3 border-b border-[#111]/15 py-1.5">
              <dt className="text-[#111]/80">{row.label}</dt>
              <dd className="tabular text-[#111]/80">
                <Value value={nutrients[row.key]} whole={row.whole} /> {row.unit}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <div className={cn("space-y-1 leading-snug", extended ? "mt-3" : "mt-2.5", small ? "text-[0.6875rem]" : "text-[0.75rem]")}>
        <p>
          <span className="font-semibold">contiene:</span>{" "}
          {allergens.length ? joinList(allergens.map((allergen) => ALLERGEN_LABELS[allergen])) : "ninguno de los alérgenos principales"}
        </p>
        {traces.length > 0 && (
          <p className="text-[#111]/65">
            puede contener trazas de {joinList(traces.map((allergen) => ALLERGEN_LABELS[allergen]))}
          </p>
        )}
      </div>
      <p
        className={cn(
          "mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 border-t border-[#111]/15 pt-2.5 leading-snug text-[#111]/70",
          small ? "text-[0.625rem]" : "text-[0.6875rem]",
        )}
      >
        <span className="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap text-[#111]">
          <SourceDot source={source} />
          {SOURCE_COPY[source].label}
        </span>
        <span>· {SOURCE_COPY[source].detail}</span>
      </p>
    </div>
  );
}
